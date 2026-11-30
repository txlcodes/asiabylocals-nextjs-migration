// Phnom Penh authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getCityInfoContent().
//
// ⚠️ Tour card slugs here are the LIVE slugs the backend generated, not the ones
// import_tours.py sent — the backend rebuilds the slug from the title and cuts
// it at 50 characters. See memory backend-regenerates-slug.
//
// The Khmer Rouge pages are written straight. S-21 and Choeung Ek are not
// attractions and copy that treats them as a highlight reads as obscene.
import type { CityInfoData } from './cityInfoContent';

const R2 = 'https://images.asiabylocals.com/asiabylocals/tours';
const img = (importSlug: string) => `${R2}/${importSlug}/img0/1600.webp`;

const IMG = {
    s21: img('tuol-sleng-and-killing-fields-guided-tour'),
    palace: img('royal-palace-national-museum-and-wat-phnom-with-private-tour-in-phnom-penh'),
    city: img('phnom-penh-must-visit-full-day-classic-city-tour-phnom-penh'),
    market: img('phnom-penh-morning-market-and-street-art-tour-by-tuk-tuk'),
    silk: img('phnom-penh-haft-day-tour-to-silk-island-by-tuk-tuk-phnom-penh'),
    cruise: img('phnom-penh-in-colour-street-art-and-sunset-mekong-cruise'),
    food: img('street-art-and-food-tour-with-pickup-and-beer-in-phnom-penh'),
    kampot: img('a-day-trip-to-kep-beach-and-kampot-from-phnom-penh-phnom-penh'),
    battambang: img('phnom-penh-to-battambang-transfer-with-cultural-stops-phnom-penh'),
    oudong: img('oudong-mountain-and-phnom-penh-full-day-private-tour'),
};

const CARD = {
    s21: { slug: 'tuol-sleng-and-killing-fields-guided-tour', title: 'Tuol Sleng and Choeung Ek with a Guide', description: 'The two Khmer Rouge sites in one half-day, with a guide and transport between them. Done quietly, at the right pace.', price: 'From $78', duration: '4 hours', image: IMG.s21, rating: '4.58' },
    s21private: { slug: 'killing-fields-and-s21-half-day-by-private-tour', title: 'Killing Fields and S-21, Private Half Day', description: 'The same two sites privately, so you can take as long as you need at each and leave when you are ready.', price: 'From $162', duration: '4 hours', image: IMG.s21, rating: '4.85' },
    palace: { slug: 'royal-palace-national-museum-and-wat-phnom-with-pr', title: 'Royal Palace, National Museum and Wat Phnom', description: 'The Silver Pagoda, the best Khmer sculpture collection anywhere, and the hill the city is named after.', price: 'From $163', duration: '4 hours', image: IMG.palace, rating: '4.88' },
    city: { slug: 'phnom-penh-must-visit-full-day-classic-city-tour', title: 'Phnom Penh Classic Full-Day City Tour', description: 'Palace, museum, markets and the riverfront in a single day, with a guide who can put them in order.', price: 'From $195', duration: '8 hours', image: IMG.city },
    market: { slug: 'phnom-penh-morning-market-and-street-art-tour-by', title: 'Morning Market and Street Art by Tuk-Tuk', description: 'The markets while they are still working, then the murals that have gone up across the city since 2015.', price: 'From $64', duration: '4 hours', image: IMG.market, rating: '4.95' },
    food: { slug: 'street-art-and-food-tour-with-pickup-and-beer', title: 'Street Art and Food Tour with Pickup', description: 'Eating where the city eats, with the ordering handled — which is the actual barrier in Cambodia.', price: 'From $51', duration: '4 hours', image: IMG.food, rating: '5.0' },
    silk: { slug: 'phnom-penh-haft-day-tour-to-silk-island-by', title: 'Koh Dach Silk Island by Tuk-Tuk', description: 'A short ferry upstream to the island where weavers still work handlooms under their houses and sell at the loom.', price: 'From $46', duration: 'Half day', image: IMG.silk, rating: '5.0' },
    cruise: { slug: 'phnom-penh-in-colour-street-art-and-sunset-mekong', title: 'Street Art and Sunset Mekong Cruise', description: 'The murals in the afternoon, then an hour on the water where the Mekong, Tonle Sap and Bassac meet.', price: 'From $72', duration: '4 hours', image: IMG.cruise, rating: '5.0' },
    kampot: { slug: 'a-day-trip-to-kep-beach-and-kampot-from', title: 'Kampot and Kep Day Trip', description: 'Pepper smallholdings under Bokor mountain, and blue swimmer crab cooked with green pepper at the Kep crab market.', price: 'From $306', duration: 'Full day', image: IMG.kampot, rating: '4.8' },
    battambang: { slug: 'phnom-penh-to-battambang-transfer-with-cultural-st', title: 'Phnom Penh to Battambang with Cultural Stops', description: 'The five-hour run on National Road 5 turned into a day out, rather than five hours of nothing.', price: 'From $215', duration: '9 hours', image: IMG.battambang },
    oudong: { slug: 'oudong-mountain-and-phnom-penh-full-day-private-to', title: 'Oudong Mountain Full-Day Private Tour', description: 'The royal capital for more than 250 years until 1866, with hilltop stupas holding the ashes of kings.', price: 'From $376', duration: '9 hours', image: IMG.oudong, rating: '5.0' },
};

export function getPhnomPenhInfoContent(slug: string): CityInfoData | null {
    switch (slug) {

        case 'tuol-sleng-and-choeung-ek-guide':
            return {
                title: 'Tuol Sleng and Choeung Ek: What to Expect, and How to Visit Properly',
                seoTitle: 'Tuol Sleng & Choeung Ek: Visitor Guide',
                description: 'A straight guide to S-21 and the Choeung Ek killing fields: opening hours, the audio guide, how long to allow, and what not to schedule afterwards.',
                heroImage: IMG.s21,
                fastFacts: [
                    { icon: 'Clock', label: 'Time needed', value: 'About half a day for both' },
                    { icon: 'MapPin', label: 'Distance apart', value: '~15 km' },
                    { icon: 'Info', label: 'Audio guide', value: 'Take it at Choeung Ek' },
                    { icon: 'AlertTriangle', label: 'Children', value: 'Not suitable for young children' },
                ],
                sections: [
                    {
                        title: 'What these two places are',
                        icon: 'Info',
                        content: "These are not attractions and this page is not going to describe them as a highlight.\n\n**Tuol Sleng** was an ordinary Phnom Penh secondary school. In 1975 the Khmer Rouge turned it into **Security Prison 21**, the central interrogation centre of a regime that killed somewhere between 1.5 and 2 million Cambodians in under four years. Between roughly **12,000 and 20,000 people** were held there. Around a dozen survived.\n\nThe buildings were barely converted, which is a large part of what makes the site what it is. The classrooms still have blackboards, tiled floors and the iron bed frames. The regime photographed every prisoner on arrival and kept meticulous files, and those photographs now fill room after room: faces looking directly at the camera, numbered.\n\n**Choeung Ek**, about fifteen kilometres out of the city, is where most of the people held at S-21 were taken to be killed. It was an orchard and a Chinese cemetery before it became one of several hundred such sites across the country. Mass graves have been excavated; others were left. The **memorial stupa at the centre holds some 5,000 skulls**, arranged and labelled by age and by the injuries that killed them.\n\nMore than two million Cambodians died between 1975 and 1979. Almost every Cambodian over fifty lost family. That is the context for how the country you are travelling in now came to look the way it does.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: 'How to visit: order, timing, and the audio guide',
                        icon: 'Clock',
                        content: "**Do them in that order** - Tuol Sleng first, Choeung Ek second. S-21 gives you the machinery and the faces; Choeung Ek is the end of the same sentence. Reversing it makes the second half abstract.\n\n**Allow about an hour and a half at each**, plus the fifteen kilometres between, so half a day for the pair. Most people come back needing the rest of the day to be quiet, which is the real reason not to book anything demanding afterwards.\n\n**Take the audio guide at Choeung Ek.** It is the single best piece of advice on this page. It is narrated in part by a survivor, it paces you around the site properly, and it lets you stand still and listen rather than read panels in the sun. There is an audio guide at Tuol Sleng too and it is also good, though the site carries more of its own weight.\n\n**Go in the morning or the early afternoon.** Both sites close in the late afternoon and you do not want to be rushing the second one. Check current hours locally; they have shifted over the years and both observe Cambodian public holidays.\n\n**Photography** is permitted in most areas and prohibited inside some of the cell blocks and at the stupa, and the signs are clear. The obvious point still needs making: people come here to visit family. Behave accordingly.\n\n**Children** - not suitable for young ones. Teenagers who have been prepared for it generally manage, and often get a great deal out of it.",
                        tourCard: CARD.s21private,
                    },
                    {
                        title: 'Guided, private, or on your own',
                        icon: 'Star',
                        content: "**With a guide** is what most people should do, and specifically a Cambodian guide. The history is within living memory and guides here frequently have a direct family connection to it. That changes the visit from a museum trip into something else, and it is worth paying for.\n\n**A private half-day** costs more and buys you control of the pace. If you think you may want to sit down for twenty minutes, or leave early, this is the version to book.\n\n**On your own** is entirely workable - a tuk-tuk will take you to both and wait, and the audio guides carry the visit. This is the cheapest route and there is no shame in it.\n\n**What to avoid**: the combined tours that stack S-21 and Choeung Ek into the same day as the Royal Palace, the Russian Market and a sunset cruise. They exist and they sell, and the whiplash does no favours to any part of the day. Give these two sites their own half-day and see the [palace and the museum](/cambodia/phnom-penh/royal-palace-phnom-penh) on a different one.\n\n**Cost**: entry at each site is modest and the audio guide is a small extra; the practical cost is transport and a guide. Budget roughly USD 25-40 for a shared guided half-day, USD 80-160 for a private one with a car.",
                    },
                    {
                        title: 'Afterwards, and reading around it',
                        icon: 'Calendar',
                        content: "Plan the rest of the day before you go, because you will not want to make decisions afterwards. The riverfront along **Sisowath Quay** in the early evening is about the right weight - the city walks there, families, kids, food carts, and the fact that Phnom Penh is a loud and functioning capital is genuinely part of what you have come to understand.\n\nWhat not to do is the rooftop bar at seven. It is not disrespect exactly, it is just that it does not work.\n\n**If you want to read one thing first**, Loung Ung's *First They Killed My Father* is a child's account of the same years and is the book most Cambodian guides will name. Rithy Panh's documentary *S21: The Khmer Rouge Killing Machine* puts former guards and a survivor in the same rooms.\n\n**On the trials**: the UN-backed tribunal ran from 2006 and convicted a small number of senior figures, including the commandant of S-21. It closed in 2022. Ask your guide what Cambodians thought of it - the answers are more varied and more interesting than the summary.\n\n**A note on donations**: both sites have official channels and both are worth supporting. The organisations working with survivors and on documentation are the ones to give to; be wary of anyone collecting at the gate.\n\nBuilding a longer trip? The [5-day Cambodia itinerary](/cambodia/itineraries/5-days) puts these sites on the afternoon of the arrival day in Phnom Penh, deliberately, so the evening after them is free.",
                    },
                ],
                faqs: [
                    { q: 'How long do you need at Tuol Sleng and Choeung Ek?', a: 'About an hour and a half at each, plus the fifteen kilometres between them, so roughly half a day for the pair. Most people need the rest of the day to be quiet afterwards, so do not schedule anything demanding after.' },
                    { q: 'Which should I visit first, S-21 or the Killing Fields?', a: 'Tuol Sleng first, Choeung Ek second. S-21 gives you the prison, the records and the faces; Choeung Ek is where that ended. Done the other way round, the second half feels abstract.' },
                    { q: 'Is the Choeung Ek audio guide worth it?', a: 'Yes, and it is the single most useful thing to take. It is narrated in part by a survivor and it paces you around the site so you can stand still and listen rather than read panels in the sun.' },
                    { q: 'Can children visit Tuol Sleng?', a: 'Not young children. The photographs, the cells and the stupa are explicit, and both sites say so. Teenagers who have been prepared for it usually manage well and often take a lot from it.' },
                    { q: 'Do I need a guide for the Killing Fields?', a: 'Not strictly - the audio guides carry both sites and a tuk-tuk will take you and wait. But a Cambodian guide frequently has a direct family connection to these years, and that turns it into a different kind of visit.' },
                    { q: 'How much does it cost to visit S-21 and Choeung Ek?', a: 'Entry at each is modest with a small charge for the audio guide. The real cost is transport and a guide: roughly USD 25-40 for a shared guided half-day, or USD 80-160 for a private car and guide.' },
                ],
            };

        case 'royal-palace-phnom-penh':
            return {
                title: 'Royal Palace and the Silver Pagoda: Dress Code, Hours and What You Can Actually See',
                seoTitle: 'Royal Palace Phnom Penh: Tickets & Dress Code',
                description: 'What is open at the Royal Palace in Phnom Penh, the Silver Pagoda inside it, the dress code enforced at the gate, and why the National Museum next door closes for lunch.',
                heroImage: IMG.palace,
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'Dress code', value: 'Shoulders and knees, enforced' },
                    { icon: 'Star', label: 'Silver Pagoda floor', value: '5,000 silver tiles' },
                    { icon: 'Star', label: 'Gold Buddha', value: '90 kg, 2,000+ diamonds' },
                    { icon: 'Clock', label: 'National Museum', value: 'Closes for lunch' },
                ],
                sections: [
                    {
                        title: 'A palace that is still someone’s house',
                        icon: 'Star',
                        content: "The Royal Palace has been the residence of the Cambodian king since **1866**, when the capital moved back to Phnom Penh, and it is **still lived in**. That single fact governs the whole visit.\n\nThe royal apartments are closed and always will be. The **Throne Hall**, the building on every postcard, is seen from the outside; you walk the terrace and look in, rather than through. That disappoints people who arrive expecting Bangkok's Grand Palace, and it is worth knowing before you pay rather than after.\n\nWhat you do get is a compound that is calm, well kept and genuinely beautiful, with a coronation hall, a pavilion Napoleon III shipped over in pieces, and gardens that are still gardens rather than a queue management system. It is smaller and quieter than its Thai equivalent, and a lot of people prefer it for exactly that.\n\n**The Silver Pagoda**, inside the same walls, is the reason to come. Its name comes from the **five thousand silver tiles of its floor**, more than five tonnes of them, most now covered with carpet to protect them - a corner is left exposed so you can see. Inside is the Emerald Buddha of Cambodia, in baccarat crystal, and in front of it a life-size Maitreya Buddha of **90 kilograms of gold set with more than two thousand diamonds**, the largest of them around 25 carats. Around the courtyard runs a mural of the Reamker, the Khmer Ramayana, painted in the 1900s and slowly being restored.",
                        tourCard: CARD.palace,
                    },
                    {
                        title: 'The dress code, and the other things that turn people away',
                        icon: 'AlertTriangle',
                        content: "**Shoulders and knees covered, for everyone, men included, and it is enforced at the gate rather than apologetically suggested.** No vests, no shorts above the knee, no strappy tops, nothing see-through. There is a place to buy or borrow a cover-up and there is a queue for it in the middle of the day, which will cost you exactly the cool morning you got up for.\n\nThe practical answer is light long trousers and a sleeved shirt. You want them anyway - the compound is open and there is very little shade.\n\n**Shoes come off** at the Silver Pagoda. Wear something you can slip out of.\n\n**Hours**: the palace opens in the morning, **closes over the middle of the day**, and reopens in the afternoon; it also shuts entirely for royal ceremonies and state occasions, sometimes at short notice. Check on the day rather than assuming.\n\n**Photography** is fine in the grounds and **not permitted inside the Silver Pagoda**. This is enforced.\n\n**Tickets** are bought at the gate. An audio guide and licensed guides are available at the entrance; the guides are worth it here because almost nothing is labelled in any depth and the Reamker mural in particular means nothing without someone to read it to you.\n\n**Go in the morning.** The palace and the [National Museum](/cambodia/phnom-penh/phnom-penh-2-day-itinerary) next door are a single unit in practice, and the museum closes for lunch, so an early start gets you both before the heat.",
                    },
                    {
                        title: 'The National Museum next door, which is the better building',
                        icon: 'MapPin',
                        content: "A hundred metres from the palace gate is the **National Museum of Cambodia**, and if you only have time for one, a lot of people would tell you to make it this one.\n\nIt holds the best collection of **Khmer sculpture anywhere in the world**: pre-Angkorian pieces from the 6th century onwards, the great Angkorian bronzes and stone figures, and a reclining Vishnu from the West Mebon that is the single finest bronze to survive from the empire. The building itself, a terracotta pavilion around an open courtyard built in 1920, is worth the ticket on its own.\n\nWhat makes it land is the order you see it in. If you come to Phnom Penh **after** Siem Reap, you will have spent days looking at these figures in situ - eroded, in place, often with their heads gone. Indoors, lit, at eye level, with the carving intact, they finally read as sculpture rather than as architecture. That is an argument for doing [Siem Reap first](/cambodia/itineraries/5-days) on a two-city trip.\n\n**It closes for lunch**, so pair it with the palace in the morning rather than the afternoon. Photography is not allowed inside the galleries but is fine in the courtyard.\n\nThe two together are about three hours. With the riverfront a five-minute walk away, that is a complete and unhurried morning.",
                        tourCard: CARD.city,
                    },
                    {
                        title: 'What else is within walking distance',
                        icon: 'Info',
                        content: "**Wat Phnom** is a fifteen-minute tuk-tuk north and is where the city gets its name: the hill (*phnom*) of Lady Penh, who according to the legend found four Buddha statues in a floating koki tree in the river around 1372 and raised the mound to house them. It is a working temple, busy with people praying for specific outcomes, and it is the one place in central Phnom Penh with genuine shade.\n\n**Sisowath Quay** runs along the front, and the promenade is where the city walks in the evening. Phnom Penh sits at the confluence of the **Mekong, the Tonle Sap and the Bassac**, which is unusual enough to be worth standing and looking at for a while.\n\n**The Central Market**, Psar Thmei, is a ten-minute ride and its **art deco dome opened in 1937** - it was briefly one of the largest domed buildings in Asia. It is bright, it is cool under the dome, and it is mostly watches and electronics now.\n\n**The Russian Market**, properly **Psar Toul Tom Poung**, is further south and is the one for silver, silk and knock-offs. It got its name from Soviet expatriates shopping there in the 1980s and nobody has bothered to change it. The food stalls in the middle are good and the whole thing is hot and cramped by eleven, so go early.\n\n**Independence Monument**, at the centre of a roundabout, is worth a look at night when it is lit - a 1958 lotus-shaped tower by Vann Molyvann, the architect of New Khmer Architecture, whose buildings are scattered across the city and are a whole separate walk.",
                        tourCard: CARD.market,
                    },
                ],
                faqs: [
                    { q: 'What is the dress code for the Royal Palace in Phnom Penh?', a: 'Shoulders and knees covered, for everyone including men, and it is enforced at the gate. No vests, shorts above the knee or strappy tops. Cover-ups can be bought or borrowed there, but the queue in the middle of the day will cost you your early start.' },
                    { q: 'Can you go inside the Throne Hall at the Royal Palace?', a: 'No. The palace is still the king’s residence, so the royal apartments are closed and the Throne Hall is viewed from outside. The Silver Pagoda in the same compound is the part you go into.' },
                    { q: 'Why is it called the Silver Pagoda?', a: 'Its floor is laid with five thousand solid silver tiles, more than five tonnes of them. Most are now covered with carpet to protect them, with a corner left exposed so visitors can see.' },
                    { q: 'Is the National Museum of Cambodia worth visiting?', a: 'It holds the best Khmer sculpture collection in the world and it is next door to the palace, so there is no reason to skip it. It lands hardest if you come to Phnom Penh after Siem Reap, when you have already seen these figures weathered and in place.' },
                    { q: 'How long do the Royal Palace and National Museum take?', a: 'About three hours for both, and they work best as a single morning because the museum closes for lunch. Add the riverfront five minutes away and that is a complete unhurried half-day.' },
                    { q: 'Can I take photos in the Royal Palace?', a: 'In the grounds yes, inside the Silver Pagoda no, and that is enforced. The National Museum next door also bans photography in the galleries but allows it in the courtyard.' },
                ],
            };

        case 'phnom-penh-2-day-itinerary':
            return {
                title: '2 Days in Phnom Penh: The Khmer Rouge Sites, the Palace and the River',
                seoTitle: '2 Days in Phnom Penh: A Complete Itinerary',
                description: 'A 2-day Phnom Penh itinerary that gives Tuol Sleng and Choeung Ek their own half-day, then the Royal Palace, the museum, the markets and the Mekong.',
                heroImage: IMG.city,
                fastFacts: [
                    { icon: 'Clock', label: 'Day 1 afternoon', value: 'S-21 and Choeung Ek' },
                    { icon: 'Clock', label: 'Day 2 morning', value: 'Palace and museum' },
                    { icon: 'MapPin', label: 'Airport', value: 'Techo (KTI), 20-24 km south' },
                    { icon: 'Star', label: 'Best half-day extra', value: 'Koh Dach silk island' },
                ],
                sections: [
                    {
                        title: 'Why two days, and why in this order',
                        icon: 'Star',
                        content: "Two nights is the minimum that makes Phnom Penh worth the journey, and it is also enough. One day gets you the Khmer Rouge sites or the palace, not both, and a single day that tries for both does justice to neither.\n\nThe order matters more than the content. **Tuol Sleng and Choeung Ek go on the afternoon of the first day**, and nothing else goes after them. The palace, the museum and the river go on the second morning. Done that way the trip has a shape: the hardest thing first, and then a day that shows you the city those events happened to, still functioning, loud and ordinary.\n\nThe reverse order - palace first, killing fields last - is what a lot of tours sell because it fits their transfers, and it leaves you finishing the city at Choeung Ek and getting on a plane. It is a worse trip.\n\nOne piece of logistics that catches people out: **Phnom Penh switched to Techo International Airport on 9 September 2025**, about 20 to 24 kilometres south of the centre, so allow 40 to 50 minutes each way and more in the evening peak. The old airport was half that.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: 'Day 1: arrive, and the Khmer Rouge sites',
                        icon: 'Clock',
                        content: "**Morning** - however you arrive. From Siem Reap it is 315 kilometres and five and a half to six hours on National Road 6, or 55 minutes flying which is about four and a half hours door to door now both airports sit outside their cities. Either way you land with an afternoon.\n\n**Afternoon: Tuol Sleng, then Choeung Ek.** S-21 was a secondary school until the Khmer Rouge converted it in 1975; the classrooms still hold the iron bed frames and the photographs the regime took of every prisoner on arrival. Of the twelve to twenty thousand people held there, around a dozen survived. Choeung Ek is fifteen kilometres out, and its memorial stupa holds some 5,000 skulls. **Take the audio guide there** - it is narrated in part by a survivor and it is what makes the site walkable.\n\nAllow an hour and a half at each, so half a day for the pair. Our [full guide to both sites](/cambodia/phnom-penh/tuol-sleng-and-choeung-ek-guide) covers hours, photography rules and what to read first.\n\n**Evening: Sisowath Quay.** The riverfront promenade is where the city walks after work - families, food carts, aerobics classes in the park. It is the right weight for what is left of the day and it is free. Eat somewhere unremarkable and go to bed.",
                        tourCard: CARD.s21private,
                    },
                    {
                        title: 'Day 2: palace, museum, markets, Mekong',
                        icon: 'MapPin',
                        content: "**Early morning: the Royal Palace.** Residence of the Cambodian king since 1866 and still lived in, so the apartments are closed and the Throne Hall is seen from outside. The **Silver Pagoda** in the same compound is floored with five thousand silver tiles, most now covered, and holds a Buddha of 90 kilograms of gold set with more than two thousand diamonds. **Shoulders and knees covered**, enforced at the gate. Details in our [Royal Palace guide](/cambodia/phnom-penh/royal-palace-phnom-penh).\n\n**Late morning: the National Museum**, a hundred metres away, holding the best Khmer sculpture collection in the world in a 1920 terracotta pavilion. It **closes for lunch**, so this has to be a morning stop.\n\n**Afternoon: the markets.** The **Central Market**'s art deco dome opened in 1937 and is cool underneath; the **Russian Market**, properly Psar Toul Tom Poung, is the one for silver, silk and knock-offs, hot and cramped by eleven so aim early or late. A tuk-tuk street-art and market run is the easiest way to see the streets between them, and the mural scene here has become genuinely good since about 2015.\n\n**Evening: the Mekong.** Phnom Penh sits where the Mekong, the Tonle Sap and the Bassac meet, and an hour on the water at sunset costs very little. It is also the best way to understand the geography that put a capital here.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'If you have a third day',
                        icon: 'Calendar',
                        content: "**Koh Dach, the silk island** - a short ferry upstream, and the best of the options. Weavers still work handlooms under their stilt houses and sell direct at the loom, for a fraction of the Russian Market price and with the piece being made in front of you. It is a half-day by tuk-tuk or a full day by bike, and the island itself is flat, green and almost traffic-free.\n\n**Oudong**, 40 kilometres north-west, was the royal capital for more than 250 years until 1866, and its hilltop stupas hold the ashes of kings. A full day with the drive, and quiet.\n\n**Kampot and Kep** as a day trip - three to four hours each way, which is a lot for one day, but the pepper smallholdings and the Kep crab market are the best eating in the country. If you can stay a night instead, do; if your dates are fixed, the day trip is still worth it.\n\n**Phnom Tamao**, the wildlife rescue centre south of the city, takes in animals confiscated from the trade and is a genuine rescue operation rather than a zoo with a good story. Worth checking the current arrangements before booking.\n\nIf the third day is really about getting somewhere else, the transfer to **Battambang** with cultural stops on National Road 5 turns five hours of road into a day, and lines you up for the bamboo train and the bat cave. Our [Cambodia itineraries](/cambodia/itineraries) set out where each of these fits.",
                        tourCard: CARD.silk,
                    },
                ],
                faqs: [
                    { q: 'Is 2 days enough for Phnom Penh?', a: 'Yes for a first visit. Two days covers Tuol Sleng and Choeung Ek with their own half-day, the Royal Palace and the National Museum, the markets and an evening on the Mekong. A third day buys Koh Dach silk island or Oudong.' },
                    { q: 'What order should I do Phnom Penh in?', a: 'Khmer Rouge sites on the first afternoon with nothing after them, palace and museum on the second morning. Doing it the other way round means finishing your trip at Choeung Ek and getting on a plane, which is a worse day.' },
                    { q: 'How do I get from Siem Reap to Phnom Penh?', a: '315 km on National Road 6, five and a half to six hours by bus, or 55 minutes flying which works out around four and a half hours door to door now both airports are well outside their cities. The bus drops you in the centre; the plane saves about ninety real minutes.' },
                    { q: 'How far is Phnom Penh airport from the city?', a: 'Techo International Airport opened on 9 September 2025 about 20 to 24 kilometres south of the centre. Allow 40 to 50 minutes and more in the evening peak. The airport it replaced was roughly half that distance.' },
                    { q: 'Is Phnom Penh worth visiting?', a: 'Yes, and not only for the Khmer Rouge sites. It has the best Khmer sculpture collection in the world, a still-occupied royal palace, a genuinely good street-food and mural scene, and a riverfront at the meeting of three rivers. Two days is the right amount.' },
                    { q: 'Is Phnom Penh safe for tourists?', a: 'Broadly yes, with ordinary city caution. Bag-snatching from passing motorbikes is the common problem, so keep bags on the inside shoulder and phones away from the kerb, particularly at night and on the riverfront.' },
                ],
            };

        case 'phnom-penh-food-and-markets':
            return {
                title: 'Eating in Phnom Penh: The Markets, the Street Food and the Mural Streets',
                seoTitle: 'Phnom Penh Food Guide: Markets & Street Food',
                description: 'Where to eat in Phnom Penh: the four markets that matter, the Khmer dishes worth going out of your way for, and the street-art streets they sit on.',
                heroImage: IMG.food,
                fastFacts: [
                    { icon: 'Clock', label: 'Market food', value: 'Best before 09:00' },
                    { icon: 'Star', label: 'The city dish', value: 'Kuy teav, pork-bone noodles' },
                    { icon: 'Wallet', label: 'Street plate', value: 'USD 1.50 - 3' },
                    { icon: 'MapPin', label: 'Best market to eat in', value: 'Psar Toul Tom Poung' },
                ],
                sections: [
                    {
                        title: 'The four markets, and what each is actually for',
                        icon: 'MapPin',
                        content: "**Psar Thmei, the Central Market** - the landmark. Its **art deco dome opened in 1937** and was briefly among the largest in Asia; it is cool underneath and worth walking through for the building. The trade inside is mostly watches, electronics and gold. Eat at the edges rather than the middle.\n\n**Psar Toul Tom Poung, the Russian Market** - named for the Soviet expatriates who shopped there in the 1980s, and the best of the four. Silver, silk, motorbike parts and knock-offs in a hot, low, cramped grid, with a food court in the middle that is genuinely good and genuinely local. Go before eleven; after that the heat under the roof becomes the main sensation.\n\n**Psar Kandal and Psar Chas (the old market)** - the smaller working markets near the river, and the ones to walk through in the morning for produce, fish and breakfast rather than for shopping.\n\n**Psar Orussey** - the biggest and the least visited by travellers, three floors of everything, where the city genuinely does its shopping.\n\nThe pattern across all of them: **the food is a morning thing**. Breakfast trade at a Cambodian market is finished by nine or ten, which is why so many visitors conclude the food is unremarkable - they arrived at two in the afternoon.",
                        tourCard: CARD.market,
                    },
                    {
                        title: 'What to order',
                        icon: 'Star',
                        content: "**Kuy teav** is the Phnom Penh breakfast: a clear pork-bone broth over rice noodles, with pork, offal, dried shrimp and fried garlic, which you finish yourself from the tray on the table - lime, chilli, herbs, bean sprouts, a spoon of sugar if that is how you take it. A dollar fifty, eaten sitting on a plastic stool before eight, and it is the most Phnom Penh thing there is.\n\n**Num banh chok** - cold rice noodles under a green fish-and-lemongrass gravy, piled with raw banana flower, cucumber and whatever herbs are in the basket. Sold from a shoulder pole or a cart, and gone by mid-morning.\n\n**Bai sach chrouk** - grilled marinated pork over broken rice with pickled vegetables and a bowl of clear broth on the side. The other breakfast, about a dollar fifty.\n\n**Lok lak** - beef seared hard with black pepper over salad and rice with a fried egg, and a dipping sauce of lime, salt and crushed **Kampot pepper**, which carries a protected geographical indication and is the reason the sauce works.\n\n**Fish amok** - the national dish, a coconut and kroeung curry steamed in a banana-leaf cup until it sets. Steamed, not stirred in a wok; the loose version is the shortcut.\n\n**Prahok ktis** - fermented fish paste with pork and coconut, eaten with raw vegetables. A genuine acquired taste and the most honest thing on a Khmer menu.\n\nCambodian food is **much less chilli-forward than Thai**. Heat sits on the table, not in the pot.",
                        tourCard: CARD.food,
                    },
                    {
                        title: 'Where to eat, beyond the markets',
                        icon: 'Info',
                        content: "**Bassac Lane** - a cluster of narrow bar-and-kitchen spaces off Street 308, small, good and busy in the evening. This is where the city's own restaurant scene got interesting.\n\n**Street 240 and around** - independent kitchens, coffee and the pleasant end of the colonial grid, walkable from the palace.\n\n**Boeung Keng Kang (BKK1)** - the expat district, which cuts both ways: reliable international food, less reason to have flown here for it. Good for a night when you want a salad.\n\n**The riverfront, Sisowath Quay** - the view is the product and the food is priced for it. Have a drink, eat elsewhere.\n\n**The training restaurants** are a real Phnom Penh thing and worth seeking out: several kitchens in the city run as hospitality training programmes for young Cambodians from difficult backgrounds, and a few of them cook as well as anywhere in the city. Ask your guide which are currently operating - the list changes.\n\n**Street food safety** works the same as anywhere: eat where there is turnover and a queue, prefer things cooked to order in front of you, and be more careful with cut fruit and ice from unbranded sources than with hot food off a busy stall. Bottled water throughout.",
                    },
                    {
                        title: 'The murals, and putting a day together',
                        icon: 'Calendar',
                        content: "Phnom Penh has quietly become a **street-art city** since around 2015, and the work is concentrated in a few areas rather than scattered: the lanes off the riverfront, around the White Building site, and pockets across the south of the centre. A lot of it is Cambodian rather than imported, and several pieces deal directly with the city's own recent history.\n\nIt pairs naturally with food, which is why most of the good tuk-tuk tours here do both - murals in the late afternoon, then eating as the light goes, then the river. The city is flat and compact enough that a tuk-tuk covers a lot of ground in four hours.\n\n**A good eating day in Phnom Penh** looks like this: kuy teav at a market stall before eight; the [Royal Palace and the National Museum](/cambodia/phnom-penh/royal-palace-phnom-penh) in the cool of the morning; the Russian Market food court before eleven; the middle of the day indoors, because it is genuinely hot; murals and street food from four; and an hour on the Mekong at sunset.\n\n**Coffee** deserves a note. Cambodian iced coffee is dark, often butter-roasted, and served over ice with condensed milk - ask for *kafe tuk doh koh* and expect sweet. There is also a serious third-wave scene here now, much of it sourcing from Mondulkiri in the east, which is a genuinely good Cambodian arabica most visitors never hear about.",
                        tourCard: CARD.cruise,
                    },
                ],
                faqs: [
                    { q: 'What food is Phnom Penh known for?', a: 'Kuy teav, a clear pork-bone noodle soup you finish yourself at the table, is the city’s breakfast and the dish most associated with it. Beyond that: num banh chok, bai sach chrouk, lok lak with Kampot pepper, and fish amok.' },
                    { q: 'Which market is best for food in Phnom Penh?', a: 'Psar Toul Tom Poung, the Russian Market, whose food court in the middle is both good and genuinely local. Go before eleven - after that the heat under the low roof becomes the main sensation.' },
                    { q: 'What time should I go to a Phnom Penh market?', a: 'Before nine if you are there to eat. The breakfast trade at a Cambodian market finishes by nine or ten, which is why visitors who turn up mid-afternoon conclude the food is unremarkable.' },
                    { q: 'Is Cambodian food spicy?', a: 'Much less than Thai. Khmer cooking is built on lemongrass, galangal, turmeric and kaffir lime rather than chilli, and heat is offered on the table rather than cooked in.' },
                    { q: 'Is street food in Phnom Penh safe?', a: 'Broadly yes with normal care: eat where there is turnover and a queue, choose food cooked to order in front of you, and be more cautious with cut fruit and ice from unbranded sources than with anything hot off a busy stall.' },
                    { q: 'What is Kampot pepper?', a: 'Pepper grown on smallholdings around Kampot in the south, carrying a protected geographical indication - the first Cambodia registered. Green peppercorns still on the stem are a different ingredient from ground pepper, and they are what makes the lok lak dipping sauce work.' },
                ],
            };

        case 'phnom-penh-to-siem-reap-transport':
            return {
                title: 'Phnom Penh to Siem Reap: Bus, Flight or Private Car, and Which Actually Wins',
                seoTitle: 'Phnom Penh to Siem Reap: Bus vs Flight',
                description: '315 km on National Road 6. Bus, flight, private car and boat compared on real door-to-door time, now that both Cambodian airports have moved out of town.',
                heroImage: IMG.battambang,
                fastFacts: [
                    { icon: 'MapPin', label: 'Distance', value: '315 km, National Road 6' },
                    { icon: 'Clock', label: 'Bus', value: '5.5 - 6 hours, centre to centre' },
                    { icon: 'Clock', label: 'Flight', value: '55 min air, ~4.5 h door to door' },
                    { icon: 'Wallet', label: 'Private car', value: 'From about USD 90' },
                ],
                sections: [
                    {
                        title: 'The arithmetic nobody does',
                        icon: 'Star',
                        content: "The standard advice is to fly, and it was right until recently. **Both Cambodian airports have moved, and both moved further out.**\n\n**Siem Reap-Angkor International (SAI)** opened on 16 October 2023, about **45 kilometres east** of Siem Reap - a 45 to 60 minute drive, up to 75 in the rains or at peak hour. The airport it replaced was ten minutes from town.\n\n**Techo International (KTI)** opened on 9 September 2025, about **20 to 24 kilometres south** of Phnom Penh, a 40 to 50 minute run. Roughly double the old one.\n\nSo the flight, which is **55 minutes in the air**, now looks like this door to door: 45 minutes to KTI, an hour or more at the airport, 55 minutes flying, then an hour into Siem Reap. **About four and a half hours**, plus whatever buffer you personally keep.\n\nThe bus is **315 kilometres on National Road 6** and takes **five and a half to six hours**, and it puts you down in the middle of town at both ends. That is a gap of roughly ninety useful minutes, for several times the price and two airport experiences.\n\n**The honest conclusion**: fly if your trip is five days or shorter and every hour counts. Take the road if it is not, because the ninety minutes is not worth much and the country between the two cities is most of the country.",
                        tourCard: CARD.battambang,
                    },
                    {
                        title: 'The options in detail',
                        icon: 'Info',
                        content: "**Bus** - the default, and better than its reputation. Several operators run the route with air-conditioned coaches, most with a rest stop, from roughly USD 10 to 25 depending on the operator and the seat. The fastest scheduled services do it in about five and a half hours. Book a day or two ahead in the November to February peak; outside that, the morning of is usually fine.\n\n**Sleeper bus** - overnight services exist with flat berths. They save you a hotel night and cost you a night's sleep on a road that is not smooth. Most people try it once.\n\n**Minivan** - faster and less comfortable, around four and a half to five hours if the driver is in a hurry, which is not always something to wish for.\n\n**Private car with driver** - from about USD 90 for the route and the obvious choice for two or more people. It is also the version that turns the transfer into a day: **Kampong Thom** is roughly halfway and has the pre-Angkorian brick towers of **Sambor Prei Kuk** nearby, listed by UNESCO in 2017 and older than Angkor itself. Several operators sell exactly this, a transfer with cultural stops, and it is a much better use of the day than five hours of nothing.\n\n**Flight** - Cambodia Angkor Air and others run the route several times a day, 55 minutes in the air, typically USD 70-150 one way depending on season and how far ahead you book.\n\n**Boat** - there is a river and lake service in the wet season, and it is slow, expensive and uncomfortable compared with the alternatives. The good Cambodian boat journey is Siem Reap to **Battambang**, not this one.",
                    },
                    {
                        title: 'Breaking the journey, which is usually the right call',
                        icon: 'MapPin',
                        content: "If you have the days, do not treat this as a transfer at all.\n\n**Battambang** is the best stop in the country that nobody makes. It is not on National Road 6 - it sits west, on National Road 5 - so it is a detour rather than a waypoint, but from Phnom Penh it is about five hours and from Battambang to Siem Reap about three, which is barely more road than the direct route. You get French shophouses on a river, the **bamboo train** (now running on a purpose-built track at Banan rather than the original O Dambong line, which is worth knowing before you buy the ticket), and at dusk millions of wrinkle-lipped bats pouring out of a cliff cave at **Phnom Sampeau** in an unbroken half-hour ribbon. The same hill holds a Khmer Rouge killing cave, and meeting that after Phnom Penh and before Siem Reap is the right order for the history.\n\n**Kampong Thom** is the halfway stop on the direct route, and **Sambor Prei Kuk** nearby is pre-Angkorian - 7th-century brick towers standing in forest, with almost nobody there.\n\n**Kampong Cham**, a couple of hours out of Phnom Penh, has the bamboo bridge to Koh Paen in the dry season, rebuilt by hand every year after the floods take it.\n\nOur [6-day](/cambodia/itineraries/6-days) and [7-day](/cambodia/itineraries/7-days) Cambodia itineraries both put Battambang between the two cities, for exactly this reason.",
                        tourCard: CARD.oudong,
                    },
                    {
                        title: 'Practicalities',
                        icon: 'Clock',
                        content: "**Direction matters.** Do **Siem Reap first and Phnom Penh second** if you can. You have the most energy for Angkor on the days you have just arrived, it is easier to reach the Khmer Rouge sites having already seen what Cambodia built, and it puts your last day near the nearer airport.\n\n**Fly open-jaw**, into Siem Reap and out of Phnom Penh. Regional carriers price the legs separately, so it usually costs the same as a return into either, and you never repeat the 315 kilometres.\n\n**Leave in the morning** whichever way you go. An afternoon departure by road means arriving after dark, and National Road 6 at night with livestock and unlit motorbikes is not the part of Cambodia to experience.\n\n**Road conditions** are fine - surfaced the whole way, with the normal delays for roadworks, markets spilling into the carriageway and slow traffic. The five and a half to six hours already includes that reality; do not plan on beating it.\n\n**Book ahead** in the November to February peak, a day or two for buses and longer for the better private drivers. Outside peak, same-day is usually fine.\n\n**Money on the road**: US dollars everywhere, riel as change under a dollar, and small notes for rest stops. Bring clean, untorn bills - damaged ones get refused.",
                    },
                ],
                faqs: [
                    { q: 'Should I fly or take the bus from Phnom Penh to Siem Reap?', a: 'The flight is 55 minutes in the air but about four and a half hours door to door now both airports sit well outside their cities. The bus is 315 km and five and a half to six hours, centre to centre, for a fraction of the price. The plane buys you roughly ninety useful minutes.' },
                    { q: 'How long is the bus from Phnom Penh to Siem Reap?', a: 'Five and a half to six hours over 315 kilometres on National Road 6, with the fastest scheduled services around five and a half. Tickets run roughly USD 10 to 25 depending on the operator.' },
                    { q: 'Is the road from Phnom Penh to Siem Reap good?', a: 'Yes, surfaced the whole way, with the usual delays for roadworks, roadside markets and slow traffic. The quoted five and a half to six hours already accounts for that, so do not plan on beating it. Travel in daylight.' },
                    { q: 'Can I stop somewhere between Phnom Penh and Siem Reap?', a: 'Kampong Thom is roughly halfway, with the pre-Angkorian brick towers of Sambor Prei Kuk nearby - UNESCO-listed in 2017 and older than Angkor. Battambang is a detour on National Road 5 rather than a waypoint, but it is the best stop in the country that most people skip.' },
                    { q: 'How much is a private car from Phnom Penh to Siem Reap?', a: 'From about USD 90 for the route, which makes it the obvious choice for two or more people. Transfer-with-stops versions cost more and turn five hours of road into an actual day out.' },
                    { q: 'Should I visit Siem Reap or Phnom Penh first?', a: 'Siem Reap first. You have the most energy for Angkor on your freshest days, the Khmer Rouge sites land better once you have seen what Cambodia built, and it leaves your last day near the closer airport. Fly open-jaw so you never repeat the 315 km.' },
                ],
            };

        case 'best-time-to-visit-phnom-penh':
            return {
                title: 'Best Time to Visit Phnom Penh: Heat, Rain and the Water Festival',
                seoTitle: 'Best Time to Visit Phnom Penh: Month by Month',
                description: 'Phnom Penh month by month: the cool dry window, why April is genuinely hard work, and the November water festival that marks the Tonle Sap reversing.',
                heroImage: IMG.cruise,
                fastFacts: [
                    { icon: 'Star', label: 'Best window', value: 'November - February' },
                    { icon: 'AlertTriangle', label: 'Hottest', value: 'April, high 30s' },
                    { icon: 'Calendar', label: 'Water festival', value: 'Bon Om Touk, November' },
                    { icon: 'Wallet', label: 'Cheapest', value: 'May - September' },
                ],
                sections: [
                    {
                        title: 'The short answer',
                        icon: 'Star',
                        content: "**November to February.** Dry, with mornings that are actually pleasant and evenings you can spend outside, which matters more in Phnom Penh than in Siem Reap because this is a city you see on foot and from a tuk-tuk rather than inside a temple complex.\n\nThe city is hotter and more humid than most visitors expect, and it does not have Siem Reap's option of retreating to a hotel pool between temples. A day here is markets, a palace courtyard, a walk along the river - all of it outdoors, most of it unshaded.\n\n**November is the standout month**, and not only for the weather. **Bon Om Touk**, the water festival marking the reversal of the Tonle Sap river, falls in November and is the biggest event in the Cambodian calendar. Boat racing teams come from across the country, the riverfront fills, and the city is busier and better than at any other time of year. It is also completely booked out, so plan months ahead or plan around it.\n\nThe flip side: **April**. High thirties, heavy humidity ahead of the rains, and a city that becomes genuinely hard work between eleven and four.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'Month by month',
                        icon: 'Calendar',
                        content: "**November** - the best month. Rains finished, humidity dropping, the river high, and the water festival. Book early.\n\n**December - January** - the coolest and driest stretch, with mornings in the mid-twenties. Peak season prices, though Phnom Penh never gets Siem Reap's crush.\n\n**February** - still dry and comfortable, warming through the month.\n\n**March** - heat building. Mornings fine, afternoons increasingly not.\n\n**April** - the hardest month. High thirties, thick humidity, and **Khmer New Year around 13-16 April**, which is a genuine national shutdown. Much of Phnom Penh empties as people return to their home provinces; a lot of businesses and some museums close, and the city is unusually quiet in a way that is either lovely or inconvenient depending on your plans. Water-throwing is part of it and you will not stay dry.\n\n**May - June** - the rains establish. Hot, humid, with heavy afternoon storms that can flood streets quickly and briefly. Prices fall.\n\n**July - August** - proper wet season, usually one heavy hour rather than all-day rain. The city is green, the river is rising, and hotels are cheap.\n\n**September - October** - the wettest weeks and the lowest prices. **Pchum Ben**, the ancestor festival, falls in September or October and is a solemn public holiday when pagodas are crowded and many businesses close for several days. Worth seeing; worth checking the dates.",
                    },
                    {
                        title: 'Practical planning for the heat and the rain',
                        icon: 'Clock',
                        content: "**Shape the day around the middle of it.** Out early for the markets - the food trade is done by nine anyway - then the [palace and the museum](/cambodia/phnom-penh/royal-palace-phnom-penh) in the cool of the morning, indoors or asleep from twelve to three, and back out from four. This is not laziness; it is how the city itself works.\n\n**The rain is short and sharp**, not a drizzle. From May to October the afternoon storm arrives fast, drops a lot of water, floods some streets for half an hour and then stops. A light poncho beats an umbrella because the wind comes with it, and tuk-tuks have roll-down sides that work better than you would expect.\n\n**Dress for the palace, not for the weather.** The Royal Palace enforces shoulders and knees at the gate, for everyone, whatever the temperature. Light long trousers and a sleeved shirt are the answer and are better in the sun anyway.\n\n**Mosquitoes** are worth taking seriously, particularly at dusk and in the rainy months. Dengue is present in Cambodia and Phnom Penh is an urban dengue environment; repellent and covered ankles in the evening are the sensible minimum.\n\n**Flooding** during heavy rain affects some streets more than others, and a tuk-tuk will simply refuse a flooded road. Build slack into anything time-critical in the wet season.",
                        tourCard: CARD.market,
                    },
                    {
                        title: 'Prices, crowds and festivals',
                        icon: 'Wallet',
                        content: "Phnom Penh is cheaper than Siem Reap for equivalent quality and much less seasonal, because it is a working capital rather than a tourism town. The swing is real but nothing like the temple economy up north.\n\n**Peak (December - January, plus water festival week in November)**: rates up meaningfully, and the water festival week is genuinely full. Book ahead for that one specifically.\n\n**High (November, February)**: comfortable weather, good availability.\n\n**Shoulder (March, October)**: softening prices, workable conditions.\n\n**Low (May - September)**: 30-40% below peak, and good hotels become very good value.\n\n**What things cost**: guesthouse double USD 15-30; a good hotel with a pool USD 40-80; the riverside and BKK1 boutiques USD 100 and up. A tuk-tuk across town is a couple of dollars, a half-day city tour USD 45-65, and a private full-day car with guide USD 130-200. Street food USD 1.50-3 a plate.\n\n**Festivals worth knowing about**: **Bon Om Touk** in November, the water festival and the best thing in the city's year; **Khmer New Year** in mid-April, when the city empties and closes; **Pchum Ben** in September or October, a solemn ancestor festival and a multi-day public holiday.\n\nIf you are planning dates across a whole trip rather than one city, our [Cambodia itineraries](/cambodia/itineraries) set out honestly what each trip length reaches, and the [2-day Phnom Penh itinerary](/cambodia/phnom-penh/phnom-penh-2-day-itinerary) shows what the city itself needs.",
                    },
                ],
                faqs: [
                    { q: 'What is the best time to visit Phnom Penh?', a: 'November to February - dry, with mornings that are genuinely pleasant. November is the standout because Bon Om Touk, the water festival marking the Tonle Sap reversing, falls then and is the biggest event in the Cambodian calendar.' },
                    { q: 'How hot does Phnom Penh get?', a: 'April is the hardest month, with high thirties and thick humidity ahead of the rains. Unlike Siem Reap, almost everything here is outdoors and unshaded, so plan an early start, the middle of the day indoors, and back out from four.' },
                    { q: 'What is Bon Om Touk?', a: 'The Cambodian water festival, held in November, marking the reversal of the Tonle Sap river. Boat racing teams come from across the country and the Phnom Penh riverfront fills. It is the best week of the year in the city and the hardest to get a room in.' },
                    { q: 'Should I avoid Khmer New Year in Phnom Penh?', a: 'It depends what you want. Around 13-16 April much of the city returns to home provinces, businesses and some museums close, and the streets are quiet apart from the water-throwing. It is a striking time to be here and a bad time to need anything organised.' },
                    { q: 'Is the rainy season a bad time for Phnom Penh?', a: 'Not particularly. May to October usually means one heavy afternoon hour rather than all-day rain, prices are 30-40% lower, and the city is green. Streets flood briefly, so build slack into anything time-critical.' },
                    { q: 'Is Phnom Penh cheaper than Siem Reap?', a: 'Generally yes, for equivalent quality, and it is much less seasonal because it is a working capital rather than a tourism town. Guesthouse doubles run USD 15-30 and a good pool hotel USD 40-80.' },
                ],
            };

        case 'phnom-penh-1-day-itinerary':
            return {
                title: 'One Day in Phnom Penh: The Order That Makes It Bearable',
                seoTitle: 'One Day in Phnom Penh: Hour-by-Hour Plan',
                description: 'A one-day Phnom Penh plan that puts the Khmer Rouge sites in the afternoon and the palace in the cool of the morning, with real timings and what to drop.',
                heroImage: IMG.city,
                fastFacts: [
                    { icon: 'Clock', label: 'Museum closes', value: 'For lunch - go early' },
                    { icon: 'AlertTriangle', label: 'Palace dress code', value: 'Shoulders and knees, enforced' },
                    { icon: 'Clock', label: 'S-21 + Choeung Ek', value: 'About half a day' },
                    { icon: 'MapPin', label: 'Airport', value: 'Techo, 20-24 km south' },
                ],
                sections: [
                    {
                        title: 'Morning: palace, museum, and the heat you are beating',
                        icon: 'Clock',
                        content: "One day in Phnom Penh works if you do the sights in the cool and the history in the afternoon. The reverse - which is how most combined tours sell it - finishes your day at a mass grave and then asks you to enjoy the riverfront.\n\n**08:00 Royal Palace.** Royal residence since 1866 and still lived in, so the apartments are shut and the Throne Hall is seen from outside. The **Silver Pagoda** in the same compound is floored with five thousand solid silver tiles, mostly under carpet now with a corner left exposed, and holds a Maitreya Buddha of **90 kilograms of gold set with more than 2,000 diamonds**. Shoulders and knees covered, enforced at the gate, for men too. Shoes off at the pagoda.\n\n**10:00 National Museum**, a hundred metres away. The best Khmer sculpture collection in the world, in a terracotta pavilion built in 1920 around an open courtyard. **It closes for lunch**, which is the single scheduling constraint of the day. If you have come from Siem Reap it lands hard: these are the same figures you saw weathered and headless on the temple walls, here intact and at eye level.\n\n**11:30 Wat Phnom** if you have energy, a short ride north. The hill the city is named after - *phnom* - where Lady Penh is said to have found four Buddha statues in a floating koki tree around 1372. It is a working temple and the only real shade in the centre.",
                        tourCard: CARD.palace,
                    },
                    {
                        title: 'Afternoon: Tuol Sleng and Choeung Ek',
                        icon: 'Info',
                        content: "Give the afternoon to these two and put nothing after them.\n\n**Tuol Sleng** was an ordinary secondary school until the Khmer Rouge turned it into **Security Prison 21** in 1975. The classrooms still have the blackboards, the tiled floors and the iron bed frames, and room after room is filled with the photographs the regime took of every prisoner on arrival. Between **12,000 and 20,000** people were held there. Around a dozen survived.\n\n**Choeung Ek** is fifteen kilometres out, where most of them were taken to be killed. The memorial stupa holds some **5,000 skulls**, arranged and labelled. **Take the audio guide** - it is narrated in part by a survivor, it paces you around the site, and it is the difference between walking a field and understanding it.\n\nAllow about an hour and a half at each plus the drive: half a day for the pair. Photography is prohibited inside some cell blocks and at the stupa, and the signs are clear. Neither site suits young children.\n\nOur [full guide to both](/cambodia/phnom-penh/tuol-sleng-and-choeung-ek-guide) covers hours, what to read first, and what the tribunal did.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: 'Evening: the river, and nothing demanding',
                        icon: 'Star',
                        content: "Plan this before you go, because you will not want to make decisions afterwards.\n\n**Sisowath Quay** at dusk is the right weight. Phnom Penh sits where the **Mekong, the Tonle Sap and the Bassac** meet, and the promenade is where the city walks after work - families, food carts, aerobics classes in the park. The fact that this is a loud, ordinary, functioning capital is genuinely part of what you came to understand.\n\n**An hour on the water** costs very little and is the best way to see the confluence. Sunset cruises leave from the quay all evening.\n\n**Eat simply.** Kuy teav, the pork-bone noodle soup the city runs on, or lok lak with a lime and Kampot pepper sauce. The [food and markets guide](/cambodia/phnom-penh/phnom-penh-food-and-markets) has where.\n\nWhat does not work is a rooftop bar at seven. It is not disrespect exactly - it just does not fit.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'What one day cannot do',
                        icon: 'AlertTriangle',
                        content: "**The markets.** Psar Thmei's art deco dome opened in 1937 and Psar Toul Tom Poung, the Russian Market, is the one for silver and silk - but market food is a morning thing, finished by nine or ten, and your morning is spoken for.\n\n**Koh Dach, the silk island.** A short ferry upstream where weavers still work handlooms under their houses and sell at the loom. It is a half-day and it is the best thing in Phnom Penh that one day cannot reach.\n\n**Oudong**, the royal capital for more than 250 years until 1866, 40 kilometres north-west with hilltop stupas holding the ashes of kings. A full day.\n\n**Kampot and Kep.** Three to four hours each way. Not in one day in Phnom Penh, though they are a day trip in their own right.\n\n**The honest recommendation is two nights.** Our [two-day itinerary](/cambodia/phnom-penh/phnom-penh-2-day-itinerary) gives the Khmer Rouge sites their own afternoon and the city its own morning without either being rushed.\n\n**And leave for the airport early.** Phnom Penh moved to **Techo International on 9 September 2025**, about 20 to 24 kilometres south - a 40 to 50 minute run, more in the evening peak, and roughly double the old airport.",
                        tourCard: CARD.silk,
                    },
                ],
                faqs: [
                    { q: 'Can you see Phnom Penh in one day?', a: 'Yes, if you take the Royal Palace and National Museum in the cool of the morning and give the afternoon to Tuol Sleng and Choeung Ek. You will miss the markets, Koh Dach silk island and Oudong. Two nights is the honest recommendation.' },
                    { q: 'What order should I see Phnom Penh in?', a: 'Palace and museum first - the museum closes for lunch and the palace is unshaded. Khmer Rouge sites in the afternoon with nothing scheduled after them. River at dusk. Doing it the other way round finishes your day at a mass grave.' },
                    { q: 'How long do Tuol Sleng and Choeung Ek take?', a: 'About an hour and a half each plus the fifteen kilometres between, so roughly half a day. Take the Choeung Ek audio guide - it is narrated in part by a survivor and it is what makes the site legible.' },
                    { q: 'What is the dress code for the Royal Palace?', a: 'Shoulders and knees covered, for everyone including men, and it is enforced at the gate rather than suggested. Shoes come off at the Silver Pagoda. Light long trousers are the answer and you want them in the sun anyway.' },
                    { q: 'How far is Phnom Penh airport from the city?', a: 'Techo International opened on 9 September 2025 about 20 to 24 km south of the centre - a 40 to 50 minute drive and longer in the evening peak, roughly double the airport it replaced.' },
                    { q: 'Is one day enough for Phnom Penh?', a: 'It covers the two things people come for. Two days adds the markets, Koh Dach silk island or Oudong, and lets the Khmer Rouge afternoon sit on its own without the palace crammed around it.' },
                ],
            };

        case 'koh-dach-silk-island':
            return {
                title: 'Koh Dach: The Silk Island, and Why You Buy at the Loom',
                seoTitle: 'Koh Dach Silk Island Guide from Phnom Penh',
                description: 'Koh Dach is a short ferry upstream from Phnom Penh where weavers still work handlooms under their houses. How to get there, what silk costs, and what to look for.',
                heroImage: IMG.silk,
                fastFacts: [
                    { icon: 'MapPin', label: 'Getting there', value: 'Ferry ~30 min north of centre' },
                    { icon: 'Clock', label: 'Time needed', value: 'Half day by tuk-tuk' },
                    { icon: 'Star', label: 'What to buy', value: 'Hol ikat, at the loom' },
                    { icon: 'AlertTriangle', label: 'Watch for', value: 'Machine-made "silk"' },
                ],
                sections: [
                    {
                        title: 'A working island, twenty minutes from the capital',
                        icon: 'Star',
                        content: "Koh Dach - **Silk Island** - is a long sandbank in the Mekong a short ferry ride upstream from Phnom Penh, and the striking thing about it is how ordinary it is. There is no entrance, no ticket and no show. It is a flat, green, almost traffic-free island of villages where a large number of households still keep a handloom under the stilts of the house, and weave.\n\nYou hear it before you see it: the wooden clack of a loom beater from under a house as you cycle past. Walk up and someone will wave you in. There is no obligation to buy and usually no English, and it is one of the least packaged things you can do in Cambodia.\n\nThe island also grows things - the sandy soil takes vegetables and mulberry - and in the dry season sandbanks appear along the edge that Phnom Penh families come out to picnic on at weekends. Go on a weekday for weaving, a Sunday if you want to see the city at leisure.\n\n**Getting there** is a short ride north of the centre to the ferry, then a few minutes across the water. Tuk-tuk tours do the round trip as a half-day; by bicycle it becomes a full day and a very good one, because the island is flat and the lanes are shaded.",
                        tourCard: CARD.silk,
                    },
                    {
                        title: 'What Cambodian silk actually is',
                        icon: 'Info',
                        content: "Knowing three words turns a souvenir stop into something worth the trip.\n\n**Hol** is Cambodian **ikat**: the weft threads are tied off and dyed *before* weaving, so the pattern exists in the thread rather than being printed on the cloth. When it is woven the edges of the motif come out slightly feathered, and that softness is the tell. Cambodian hol uses an uneven twill that gives the surface a particular sheen. It is slow - a complex piece is weeks of work.\n\n**Pidan** is the pictorial version, silk ikat woven with figurative scenes, historically hung in pagodas. The most technically demanding thing on the island.\n\n**Golden silk** is the thread of the indigenous Cambodian yellow silkworm. Most Cambodian weaving today uses imported white thread from Vietnam and China because the domestic supply collapsed, so genuine golden silk is rarer, warmer in colour and costs more. It is worth asking about specifically.\n\n**How to tell silk from polyester**: real silk is warm to the touch rather than cool, it creases and the crease softens, and it has an uneven sheen rather than a flat shine. The classic burn test - real silk smells of burnt hair and crumbles to ash, polyester melts to a hard bead - is one a weaver will happily do for you on a loose thread.",
                    },
                    {
                        title: 'Buying well',
                        icon: 'Wallet',
                        content: "**Buy at the loom.** The same scarf is a fraction of the Russian Market price and the person taking the money is the person who made it. You can usually see the piece on the loom half-finished, which is the best provenance there is.\n\n**Prices** are modest by any Western standard - a simple scarf is a few dollars, a good hol piece considerably more, and a pidan hanging is a serious purchase that reflects weeks of work. Pay the asking price for handwoven work; haggling hard over a fortnight of labour to save two dollars is not a good look.\n\n**What is not local.** Plenty of what is sold on the island and across Phnom Penh is machine-made and imported. That is not a scam if it is priced as what it is, but do not pay handwoven prices for it. If a stall has fifty identical scarves, they were not woven under that house.\n\n**Beyond scarves**: krama, the checked cotton scarf every Cambodian owns and uses as a towel, a sling, a hat and a bag, is the most useful thing you will buy in this country and costs almost nothing.\n\nIf you would rather buy in the city, **Psar Toul Tom Poung**, the Russian Market, is the place - see the [food and markets guide](/cambodia/phnom-penh/phnom-penh-food-and-markets) - but you will pay more and learn less.",
                        tourCard: CARD.market,
                    },
                    {
                        title: 'Making a day of it',
                        icon: 'MapPin',
                        content: "**By bicycle** is the best version. The island is flat, the lanes are shaded and there is almost no traffic, which is a genuine relief after Phnom Penh. Several operators run bike or e-bike day trips that include the ferry.\n\n**By tuk-tuk** is the half-day version and the right one if it is hot or you are short of time.\n\n**Combine it with the city.** A common and good shape is Koh Dach in the morning and the [Royal Palace and National Museum](/cambodia/phnom-penh/royal-palace-phnom-penh) in the afternoon, or the reverse.\n\n**Or with Oudong**, 40 kilometres north-west - the royal capital for more than 250 years until 1866, with hilltop stupas holding the ashes of kings. Both are north of the city and pair into a full day.\n\n**Bring**: small dollar notes, because nobody on the island is taking a card; water; and a hat, because the lanes are shaded but the ferry and the riverbank are not.\n\n**Manners.** You are walking into people's houses. Ask before photographing a weaver, and if you spend twenty minutes watching someone work, buy something.",
                        tourCard: CARD.oudong,
                    },
                ],
                faqs: [
                    { q: 'Is Koh Dach silk island worth visiting?', a: 'Yes, and it is the least packaged thing you can do near Phnom Penh. Households still keep handlooms under their stilt houses, there is no entrance or ticket, and the island is flat, green and almost traffic-free.' },
                    { q: 'How do you get to Koh Dach from Phnom Penh?', a: 'A short ride north of the centre to the ferry, then a few minutes across the Mekong. Tuk-tuk tours do it as a half-day; by bicycle it becomes a full day and a better one, because the island is flat with shaded lanes.' },
                    { q: 'What is hol silk?', a: 'Cambodian ikat - the weft threads are tied and dyed before weaving, so the pattern lives in the thread. The motif edges come out slightly feathered and the uneven twill gives it a particular sheen. A complex piece is weeks of work.' },
                    { q: 'How can you tell real silk from fake?', a: 'Real silk feels warm rather than cool, creases and softens, and has an uneven sheen rather than a flat shine. A weaver will usually burn a loose thread for you: silk smells of burnt hair and crumbles, polyester melts into a hard bead.' },
                    { q: 'Is silk cheaper on Koh Dach than in Phnom Penh?', a: 'Considerably, and the person taking the money is the person who made it. You can often see the piece half-finished on the loom, which is the best provenance available. Do not haggle hard over handwoven work.' },
                    { q: 'What is golden silk?', a: 'Thread from the indigenous Cambodian yellow silkworm. Most weaving here now uses imported white thread because the domestic supply collapsed, so genuine golden silk is rarer, warmer in colour and costs more. Ask for it by name.' },
                ],
            };

        case 'kampot-and-kep-day-trip':
            return {
                title: 'Kampot and Kep from Phnom Penh: Pepper, Crab and a Ruined Riviera',
                seoTitle: 'Kampot & Kep Day Trip from Phnom Penh',
                description: 'Kampot pepper farms, Bokor hill station and the Kep crab market as a day trip from Phnom Penh - the real drive times and why a night there is better.',
                heroImage: IMG.kampot,
                fastFacts: [
                    { icon: 'MapPin', label: 'Phnom Penh to Kampot', value: '~150 km, 3-4 hours' },
                    { icon: 'MapPin', label: 'Kampot to Kep', value: 'About 30 minutes' },
                    { icon: 'Star', label: 'The thing to eat', value: 'Crab with green Kampot pepper' },
                    { icon: 'AlertTriangle', label: 'Honest verdict', value: 'Better as an overnight' },
                ],
                sections: [
                    {
                        title: 'What is down there',
                        icon: 'Star',
                        content: "South of Phnom Penh the country changes completely. No temples, no Khmer Rouge sites - pepper, sea, and the wreckage of two French projects.\n\n**Kampot** is a low river town of French shophouses under Bokor mountain. The pepper grown on smallholdings around it carries a **protected geographical indication, the first Cambodia registered**, and you have been eating it all trip without being told - it is what makes the lok lak dipping sauce work. The farms are visitable and the difference between green peppercorns picked that morning, still on the stem and cooked whole, and the grey dust in a shaker is not marketing.\n\n**Kep**, half an hour on, is stranger. It was built as an elite seaside town, first under the French and then by the Cambodian upper class, and the modernist villas were gutted in the war years. They are still standing - roofless, trees through them, scattered through scrub nobody has decided what to do with. Its **crab market** sells blue swimmer crab taken from baskets sitting in the shallows and cooked with green Kampot pepper while you wait. It is the best meal in the country and it is not close.\n\n**Bokor Hill Station** above Kampot is a French retreat abandoned in the 1940s, reoccupied, and abandoned again in the 1970s, with a casino shell that sits in cloud most mornings. The road up is good now and there is new development on the plateau, so temper the ruin-porn expectations.",
                        tourCard: CARD.kampot,
                    },
                    {
                        title: 'The honest arithmetic of doing it in a day',
                        icon: 'AlertTriangle',
                        content: "Phnom Penh to Kampot is about **150 kilometres and three to four hours**, most of it getting clear of the capital. Kep is another thirty minutes. Back is the same.\n\nThat is **seven to eight hours in a vehicle** for what will be four or five hours on the ground. A day trip leaves at six and gets back after dark.\n\n**Can it be done? Yes**, and it is sold that way. What fits: a pepper farm, lunch at the Kep crab market, a walk among the villas, and back. What does not fit: Bokor, the Kampot river at sunset, the caves, or anything unhurried.\n\n**Is it worth it?** If your dates are fixed and this is the only way to see the south, yes - the crab and the pepper farms are genuinely worth a long drive. If you can spare one night in Kampot, do that instead and the whole thing stops being an endurance event. People who book two nights in Kampot routinely stay four.\n\n**The train** is the other option and an underrated one: Cambodia's rehabilitated railway runs Phnom Penh to Kampot and Sihanoukville a few days a week. It is slow, it is cheap, and it is a much more pleasant way to cover that ground than the road. Check current days before planning around it.",
                    },
                    {
                        title: 'Doing the pepper properly',
                        icon: 'Info',
                        content: "The pepper farms are the part most day trips rush and they are the most interesting stop.\n\n**Kampot pepper is a protected geographical indication** - Cambodia's first, and it also carries EU protected status. That means a defined growing area, defined varieties and defined methods, and it is why the name is worth something.\n\n**The four colours are one plant at different stages.** **Green** is the unripe berry, picked and used fresh - this is what goes in the Kep crab and it cannot be exported easily, so tasting it there is the point of going. **Black** is green, dried. **Red** is the ripened berry, sweeter and more aromatic, picked when it turns. **White** is the red berry soaked and the skin removed, leaving the pale core - sharper, cleaner.\n\n**Red and white cost more than black** and are the two worth carrying home. Buy at the farm, not in a Phnom Penh market.\n\n**The plants** climb poles to three or four metres and are shaded; the farms are quiet, green and completely unlike a field crop. Most welcome visitors and several have a tasting.\n\n**Salt fields** line the road between Kampot and Kep - shallow evaporation pans worked by hand, best seen in the dry months.",
                        tourCard: CARD.kampot,
                    },
                    {
                        title: 'If you can stay the night',
                        icon: 'Calendar',
                        content: "One night turns this from a drive into a destination.\n\n**Kampot in the evening** is the argument. The river runs wide and slow under Bokor, the sunsets over the water are the best in the country, and an hour in a small boat through the mangrove channels is the most restful thing in Cambodia.\n\n**Bokor** needs a morning. The plateau is often in cloud before ten, which is exactly when the abandoned casino is worth seeing.\n\n**The caves** - Phnom Chhnork and Phnom Sorsia, between Kampot and Kep - hold pre-Angkorian brick shrines inside limestone caves, seventh century, with a local child guiding you through by torchlight for a dollar. Completely off the standard circuit.\n\n**Rabbit Island** (Koh Tonsay), a short boat from Kep, is a simple beach with basic bungalows. Not a luxury island; a quiet one.\n\n**Onward** rather than back: Kampot and Kep sit on the way to **Sihanoukville** and the ferry to **Koh Rong**, which is 35 to 50 minutes by fast boat. That is the shape of our [ten-day Cambodia itinerary](/cambodia/itineraries/10-days), and it is a much better trip than driving back to Phnom Penh the same night.",
                    },
                ],
                faqs: [
                    { q: 'Can you do Kampot and Kep as a day trip from Phnom Penh?', a: 'Yes, and it is sold that way, but it is three to four hours each way for four or five hours on the ground. You get a pepper farm, crab at the Kep market and the villas. You do not get Bokor, the river at sunset or the caves.' },
                    { q: 'How far is Kampot from Phnom Penh?', a: 'About 150 km and three to four hours, most of it getting clear of the capital. Kep is another thirty minutes beyond. The rehabilitated railway also runs the route a few days a week and is slower but far more pleasant than the road.' },
                    { q: 'What is special about Kampot pepper?', a: 'It carries a protected geographical indication - Cambodia’s first - with a defined growing area, varieties and methods. Green peppercorns picked that morning and cooked whole are a different ingredient from ground pepper, and they are what makes the Kep crab work.' },
                    { q: 'What is the difference between green, black, red and white Kampot pepper?', a: 'One plant at four stages. Green is the unripe berry used fresh, black is green dried, red is the ripened berry and sweeter, white is the red berry with the skin removed and is sharper. Red and white cost more and are the two worth taking home.' },
                    { q: 'Is Kep beach worth going for?', a: 'No. The beach is modest and grey and nobody should travel for it. Go for the crab market, the ruined modernist villas and the pepper farms. If you want sand, the islands are the answer.' },
                    { q: 'Should I stay overnight in Kampot instead?', a: 'If you can, yes. One night gets you Bokor in the morning, the river at sunset, the pre-Angkorian cave shrines and a boat through the mangroves. People who book two nights in Kampot routinely stay four.' },
                ],
            };

        case 'phnom-penh-street-art':
            return {
                title: 'Phnom Penh Street Art: A City That Started Painting in 2015',
                seoTitle: 'Phnom Penh Street Art: Where to Find the Murals',
                description: 'Phnom Penh has a real street-art scene, largely Cambodian and much of it about the city’s own recent history. Where the work is and how to see it.',
                heroImage: IMG.market,
                fastFacts: [
                    { icon: 'Calendar', label: 'Scene took off', value: 'Around 2015' },
                    { icon: 'MapPin', label: 'Densest area', value: 'Lanes off the riverfront' },
                    { icon: 'Clock', label: 'Best time', value: 'Late afternoon' },
                    { icon: 'Star', label: 'Pairs with', value: 'A tuk-tuk food run' },
                ],
                sections: [
                    {
                        title: 'Why a city with this history started painting walls',
                        icon: 'Star',
                        content: "Phnom Penh is not an obvious street-art city, which is exactly why the scene here is worth an afternoon.\n\nCambodia lost most of a generation of artists between 1975 and 1979. The Khmer Rouge targeted the educated and the creative specifically, and the classical arts - **Apsara dance, shadow puppetry, silk weaving** - were rebuilt after 1979 from the handful of practitioners who survived. That rebuilding is the dominant story of Cambodian culture for forty years, and it is a story about recovering the past.\n\nStreet art is the first significant Cambodian art form that is not about recovery. It arrived properly around **2015**, it is largely made by Cambodians in their twenties and thirties, and a lot of it is not about the Khmer Rouge at all - it is about the city now, about development, about the river, about ordinary people.\n\nSome of it is about the history, and when it is, it is oblique rather than literal in a way the memorials cannot be.\n\nYou will find work on shophouse gables, on the blind walls of new construction, in the lanes behind the riverfront, and on the shutters of businesses that only show it when they are closed - which is one reason to walk this in the evening.",
                        tourCard: CARD.market,
                    },
                    {
                        title: 'Where the work is',
                        icon: 'MapPin',
                        content: "The scene is concentrated rather than scattered, which makes it walkable.\n\n**The lanes off Sisowath Quay.** Step one street back from the riverfront promenade and the side alleys between the quay and Street 19 carry a lot of work. This is the densest area and the easiest to do on foot.\n\n**Around the old White Building site.** The White Building was a 1963 low-cost housing block by the New Khmer Architecture movement, home to hundreds of artists and musicians, and one of the most photographed buildings in the city. It was demolished in 2017. The area around where it stood remains a centre of gravity for the scene, and some of the work there is directly about its loss.\n\n**Street 93 and 95 and the lanes around Boeung Keng Kang**, where several galleries and studios sit among the murals.\n\n**Toul Tom Poung**, around the Russian Market, where shop shutters carry a lot of smaller work.\n\n**New construction hoardings** anywhere in the centre. Phnom Penh is building fast and the hoardings get painted, which means the scene turns over - a wall you photograph this year may be gone next.\n\nA guided tuk-tuk run is genuinely worth it here, more than for most things. The work moves, the good pieces are in lanes you would not turn down, and the guides know which artist did what.",
                    },
                    {
                        title: 'The architecture underneath it',
                        icon: 'Info',
                        content: "Half the pleasure of walking for murals is what you walk past, and Phnom Penh has two architectural layers most visitors never notice.\n\n**French colonial shophouses**, roughly 1900 to 1940, with shuttered upper floors and arcaded walkways, line whole blocks of the old centre. Many are derelict, some are beautifully restored, and they are the canvas a lot of the street art is painted on.\n\n**New Khmer Architecture** is the one worth learning to spot. Between independence in 1953 and 1970, under Sihanouk, Cambodian architects - above all **Vann Molyvann** - built a modernism that was genuinely its own: raised floors for airflow, deep overhangs and brise-soleil for the sun, ponds for cooling, and forms drawn from Angkorian geometry. It is one of the most interesting bodies of mid-century architecture anywhere and it is disappearing to development.\n\nWhat survives in the centre: the **Independence Monument** (1958), a lotus-shaped tower by Vann Molyvann that is best seen lit at night; the **Chaktomuk Conference Hall** on the riverfront, fan-shaped and facing the confluence; and the **National Sports Complex**, still extraordinary.\n\nThe **Central Market**'s art deco dome, 1937, is a different era again and was briefly one of the largest domed structures in Asia.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'Making an afternoon of it',
                        icon: 'Clock',
                        content: "**Go from about four.** The light is better, the heat has broken, and the shutters with work on them start coming down as businesses close.\n\n**Pair it with food.** This is the standard and correct combination, and most tuk-tuk tours here do both: murals while the light is good, eating as it goes, then the river. Phnom Penh's street food is a morning and evening thing - see the [food and markets guide](/cambodia/phnom-penh/phnom-penh-food-and-markets) - so an afternoon that ends in eating works with the city's own rhythm.\n\n**Finish on the water.** An hour on the Mekong at sunset costs very little and is the best way to understand why a capital is here at all, where three rivers meet.\n\n**By tuk-tuk** rather than on foot if you want range - the city is flat but spread out, and four hours by tuk-tuk covers what a day on foot would not.\n\n**Photography.** Ask before photographing people, and be aware that some walls are on private property where the owner commissioned the work. Nobody minds a photograph of a wall.\n\n**Buying.** Several of the artists sell through galleries around Street 240 and Boeung Keng Kang, and there are Cambodian-run print shops where the money goes to the artist rather than a middleman. Worth asking a guide.",
                    },
                ],
                faqs: [
                    { q: 'Does Phnom Penh have street art?', a: 'Yes, and a real one. It took off around 2015, it is largely made by Cambodians in their twenties and thirties, and much of it is about the city now rather than about the Khmer Rouge - which makes it the first significant Cambodian art form not primarily about recovering the past.' },
                    { q: 'Where is the street art in Phnom Penh?', a: 'Densest in the lanes one street back from Sisowath Quay, around the former White Building site, on Streets 93 and 95 near Boeung Keng Kang, and on shop shutters around the Russian Market. Construction hoardings across the centre get painted too, so the scene turns over.' },
                    { q: 'What was the White Building?', a: 'A 1963 low-cost housing block by the New Khmer Architecture movement, home to hundreds of artists and musicians and one of the most photographed buildings in Phnom Penh. It was demolished in 2017, and some of the street art around the site is directly about its loss.' },
                    { q: 'What is New Khmer Architecture?', a: 'The modernism built between independence in 1953 and 1970, above all by Vann Molyvann - raised floors, deep overhangs, ponds for cooling, and forms drawn from Angkorian geometry. The Independence Monument, Chaktomuk Conference Hall and National Sports Complex survive in the centre.' },
                    { q: 'When is the best time to see Phnom Penh street art?', a: 'From about four in the afternoon. The light is better, the heat has broken, and shop shutters with work painted on them come down as businesses close. It pairs naturally with a food run and an hour on the Mekong at sunset.' },
                    { q: 'Is a guided street art tour worth it in Phnom Penh?', a: 'More than for most things here. The work moves as buildings come and go, the best pieces are in lanes you would not turn down on your own, and guides know which artist did what and where to buy prints so the money reaches them.' },
                ],
            };
        case 'where-to-stay-in-phnom-penh':
            return {
                title: 'Where to Stay in Phnom Penh: Four Areas and What Each Trades',
                seoTitle: 'Where to Stay in Phnom Penh: Areas Compared',
                description: 'Riverside, BKK1, Daun Penh and Toul Tom Poung compared - noise, walkability, safety after dark and what a good room actually costs.',
                heroImage: IMG.city,
                fastFacts: [
                    { icon: 'Star', label: 'Best all-round', value: 'BKK1' },
                    { icon: 'MapPin', label: 'Most walkable to sights', value: 'Daun Penh / Riverside' },
                    { icon: 'Wallet', label: 'Good pool hotel', value: 'USD 40 - 80' },
                    { icon: 'AlertTriangle', label: 'Main risk', value: 'Bag-snatching from motorbikes' },
                ],
                sections: [
                    {
                        title: 'The four areas',
                        icon: 'MapPin',
                        content: "Phnom Penh is bigger and less walkable than Siem Reap, and where you sleep genuinely changes the trip.\n\n**Riverside / Sisowath Quay.** The promenade along the confluence, and where the city walks in the evening. You can walk to the **Royal Palace**, the **National Museum** and the Central Market. It is also the most touristed strip, with the hawking and the hostess bars at the northern end that come with that. Good for two nights and for people who want to step out of the door into the city.\n\n**Daun Penh**, the colonial grid just back from the river. Quieter than the quay, still walkable to everything, and full of French shophouses. Where the heritage properties are. The best compromise if walking to the sights matters to you.\n\n**BKK1 (Boeung Keng Kang)**, a kilometre or so south. The expat district: leafy streets, the best concentration of good restaurants and cafes, most of the mid-range and boutique hotels with pools, and genuinely quiet at night. You will tuk-tuk to the sights, which costs a couple of dollars. **This is the best all-round answer** for three nights or more.\n\n**Toul Tom Poung**, around the Russian Market, further south. Cheaper, more residential, a growing cluster of small guesthouses and cafes, and the market on your doorstep for the [morning food](/cambodia/phnom-penh/phnom-penh-food-and-markets). Least convenient for the palace.",
                        tourCard: CARD.city,
                    },
                    {
                        title: 'What it costs',
                        icon: 'Wallet',
                        content: "Phnom Penh is cheaper than Siem Reap for equivalent quality and much less seasonal, because it is a working capital rather than a tourism town. The December-January peak lifts rates but nothing like the temple economy up north.\n\n**Hostel dorm** USD 6-12. **Guesthouse double** USD 15-30.\n\n**Good mid-range hotel with a pool** USD 40-80, and this is where the value is.\n\n**Boutique and riverside heritage** USD 100-200.\n\n**The handful of serious luxury properties** USD 250 and up.\n\n**A pool matters** here as much as in Siem Reap. Phnom Penh is hot, almost everything you do is outdoors and unshaded, and the workable shape of a day is out early, indoors from twelve to three, out again at four.\n\n**Rooftops.** A lot of BKK1 and riverside hotels have one, and in a flat city at the meeting of three rivers that is worth more than it sounds.\n\n**Cash.** Small guesthouses want US dollars and many add a card fee. Clean, untorn notes - damaged bills get refused, and riel comes back as change under a dollar.",
                    },
                    {
                        title: 'Getting around, and the airport',
                        icon: 'Clock',
                        content: "**Tuk-tuks** cost a couple of dollars across the centre. **PassApp** and **Grab** both work and remove the negotiation, which is worth it at night.\n\n**Walking** is fine in Daun Penh and along the river and less pleasant elsewhere - pavements are parked on and crossings are a matter of walking steadily and letting traffic flow around you, which works and feels wrong for the first two days.\n\n**The airport moved.** Phnom Penh switched to **Techo International on 9 September 2025**, about **20 to 24 kilometres south** of the centre. Allow 40 to 50 minutes and more in the evening peak - roughly double the airport it replaced, and any hotel listing quoting 20 minutes predates the change. Ask whether a transfer is included.\n\n**Bus and boat stations** are mostly north and west of the centre. If you are taking the road to [Siem Reap](/cambodia/phnom-penh/phnom-penh-to-siem-reap-transport) or the train south to Kampot, staying central saves a fiddly early-morning ride.\n\n**Safety.** Ordinary city caution, with one specific local pattern: **bag-snatching from passing motorbikes**. Keep bags on the inside shoulder away from the road, do not walk with a phone out at the kerb, and be particularly aware on the riverfront at night. Violent crime against visitors is rare; this is the thing that actually happens.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'How many nights',
                        icon: 'Calendar',
                        content: "**One night** is a stopover between Siem Reap and somewhere else. You get either the Khmer Rouge sites or the palace, not both properly - our [one-day plan](/cambodia/phnom-penh/phnom-penh-1-day-itinerary) squeezes both and is honest about what it drops.\n\n**Two nights** is the right answer for most trips and what the [two-day itinerary](/cambodia/phnom-penh/phnom-penh-2-day-itinerary) is built for: Tuol Sleng and Choeung Ek their own afternoon, the palace and museum their own morning, an evening on the river.\n\n**Three nights** adds [Koh Dach silk island](/cambodia/phnom-penh/koh-dach-silk-island) or Oudong, and lets the city be a city rather than a list.\n\n**Four or more** reaches [Kampot and Kep](/cambodia/phnom-penh/kampot-and-kep-day-trip) as a day trip, though staying a night down there is much better.\n\nOne scheduling note: **do Siem Reap first** if you can. You have the most energy for Angkor on the days you have just arrived, the Khmer Rouge sites land differently once you have seen what Cambodia built, and it puts your last day near the nearer airport. Fly open-jaw in to Siem Reap and out of Phnom Penh - regional carriers price the legs separately, so it usually costs the same as a return.",
                    },
                ],
                faqs: [
                    { q: 'What is the best area to stay in Phnom Penh?', a: 'BKK1 for three nights or more - leafy, quiet at night, the best restaurants and most of the mid-range pool hotels, with a couple of dollars of tuk-tuk to the sights. Daun Penh or Riverside if walking to the palace and museum matters more.' },
                    { q: 'Is Riverside a good place to stay in Phnom Penh?', a: 'Good for two nights and for stepping straight into the city - you can walk to the Royal Palace, National Museum and Central Market. It is also the most touristed strip, with hawking and hostess bars at the northern end.' },
                    { q: 'How much is a hotel in Phnom Penh?', a: 'Guesthouse doubles USD 15-30, a good mid-range hotel with a pool USD 40-80, boutique USD 100-200. It is cheaper than Siem Reap for equivalent quality and much less seasonal, because it is a working capital.' },
                    { q: 'How far is Techo airport from central Phnom Penh?', a: 'About 20 to 24 km south, so 40 to 50 minutes and longer in the evening peak. The airport moved on 9 September 2025 and any listing quoting 20 minutes predates that.' },
                    { q: 'Is Phnom Penh safe at night?', a: 'Broadly yes with ordinary city caution. The specific local pattern is bag-snatching from passing motorbikes - keep bags on the inside shoulder, do not walk with a phone out at the kerb, and use Grab or PassApp rather than walking far after dark.' },
                    { q: 'How many nights do you need in Phnom Penh?', a: 'Two is right for most trips: the Khmer Rouge sites get their own afternoon and the palace and museum their own morning. Three adds Koh Dach silk island or Oudong. One night means choosing between the two halves.' },
                ],
            };

        case 'phnom-penh-to-battambang':
            return {
                title: 'Phnom Penh to Battambang: The Detour Most People Skip',
                seoTitle: 'Phnom Penh to Battambang: Bus, Train & Times',
                description: 'Five hours on National Road 5 to Cambodia’s calmest city - the bamboo train, the bat cave at Phnom Sampeau, and why the detour costs less road than it looks.',
                heroImage: IMG.battambang,
                fastFacts: [
                    { icon: 'MapPin', label: 'Distance', value: '~290 km, National Road 5' },
                    { icon: 'Clock', label: 'By road', value: 'About 5 hours' },
                    { icon: 'Star', label: 'Be there for', value: 'Dusk at Phnom Sampeau' },
                    { icon: 'MapPin', label: 'On to Siem Reap', value: '~170 km, 3-3.5 hrs' },
                ],
                sections: [
                    {
                        title: 'Why it costs less road than it looks',
                        icon: 'MapPin',
                        content: "Battambang is Cambodia's second city and almost nobody on the standard circuit stops there, which is the main argument for going.\n\nThe geography is the thing people get wrong. Battambang is **not** on National Road 6 between Phnom Penh and Siem Reap - it sits west, on National Road 5. That sounds like a detour, and it is, but a small one:\n\n**Phnom Penh to Battambang** is about **290 km and five hours** on NR5.\n**Battambang to Siem Reap** is about **170 km and three to three and a half hours**.\n\nThat is roughly eight and a half hours of road against the six you would spend going direct. **Two and a half extra hours buys you a whole city**, and the direct run is six hours of nothing.\n\nIt also sits in the right place for the history. Phnom Sampeau outside Battambang has a **killing cave** with a memorial at the bottom of the shaft, and meeting that before Tuol Sleng - or after, if you are heading south - gives the Khmer Rouge story a shape that Phnom Penh alone does not.\n\nOur [six-day](/cambodia/itineraries/6-days) and [seven-day](/cambodia/itineraries/7-days) Cambodia itineraries both put Battambang here for exactly this reason.",
                        tourCard: CARD.battambang,
                    },
                    {
                        title: 'Getting there',
                        icon: 'Clock',
                        content: "**Bus** is the default. Several operators run air-conditioned coaches on NR5, roughly USD 8-20 depending on the operator and the seat, about five hours with a rest stop. Book a day or two ahead in the November-to-February peak; the morning of is usually fine otherwise.\n\n**Minivan** is faster and less comfortable, four to four and a half hours if the driver is in a hurry, which is not always something to wish for.\n\n**Private car with driver** runs from about USD 80-110 and is the obvious choice for two or more people. It also lets you stop, and there are things to stop for: **Oudong**, the royal capital for more than 250 years until 1866, is 40 km out of Phnom Penh on the way, and **Kampong Chhnang** has pottery villages and a floating community on the Tonle Sap.\n\n**The train.** Cambodia's rehabilitated railway runs Phnom Penh to Battambang and on to Poipet a few days a week. It is slower than the bus and much more pleasant - check current days and times locally, because the schedule changes.\n\n**Leave in the morning** whichever way you go. Arriving in daylight matters, and NR5 after dark with livestock and unlit motorbikes is not the part of Cambodia to experience.",
                    },
                    {
                        title: 'What to do when you get there',
                        icon: 'Star',
                        content: "**Phnom Sampeau at dusk, and build the day around it.** Millions of wrinkle-lipped bats pour out of a cliff cave in an unbroken ribbon for about half an hour. There is no build-up: nothing, then a stream that does not stop. People sit at the roadside stalls below with a drink and watch it. It is free and it is one of the best things in the country.\n\nThe same hill holds a **killing cave** - a Khmer Rouge execution site where victims were thrown through a shaft in the rock - with a memorial and a reclining Buddha at the bottom. It is quiet, unvisited and harder in its way than Choeung Ek.\n\n**The bamboo train (norry)** is a bamboo platform on wheels with a small motor, run down a single track. When two meet, the lighter one is lifted off the rails by hand. Say plainly that the **original line at O Dambong was replaced by a purpose-built tourist track at Banan** - the carts and the lifting ritual are real, the route is for visitors, and it is still twenty good minutes.\n\n**The town itself** is the quietest place on the circuit: French shophouses along the Sangker river, a working market, and an arts scene - **Phare Ponleu Selpak**, the school the Cambodian circus came out of, is here and can be visited.\n\n**Banan temple** and **Ek Phnom** are eleventh-century and almost empty.",
                        tourCard: CARD.battambang,
                    },
                    {
                        title: 'The boat, and onward',
                        icon: 'Calendar',
                        content: "**The Sangker river boat to Siem Reap** is the best transfer in Cambodia and most people never hear about it. It runs six to nine hours down the river and across the top of the Tonle Sap, through floating villages and flooded forest, and it is a day out rather than a journey.\n\n**It only runs when the water is high** - roughly **August to January** - and in the dry months it either does not run or gets stuck. Check before planning around it. Seats are limited and it is worth booking ahead.\n\nIf the water is low, the road to Siem Reap is three to three and a half hours and perfectly fine.\n\n**How long to stay.** One night is enough for the bamboo train and the bats. Two nights lets you add Banan, the countryside and Phare Ponleu Selpak without hurrying, and Battambang is a pleasant place to do nothing for a day.\n\n**Direction.** Most people do Siem Reap → Battambang → Phnom Penh, which puts Angkor on the freshest days and the Khmer Rouge sites last. Coming the other way works too, and the [Phnom Penh to Siem Reap options](/cambodia/phnom-penh/phnom-penh-to-siem-reap-transport) compare the direct route if you would rather skip the detour.",
                    },
                ],
                faqs: [
                    { q: 'How long is Phnom Penh to Battambang?', a: 'About 290 km and five hours on National Road 5, by bus for USD 8-20 or private car from around USD 80-110. A minivan does it in four to four and a half if the driver hurries.' },
                    { q: 'Is Battambang worth the detour?', a: 'Phnom Penh to Battambang to Siem Reap is about eight and a half hours of road against six going direct. Two and a half extra hours buys a whole city - the bamboo train, the bat exodus at Phnom Sampeau, French shophouses and almost no other visitors.' },
                    { q: 'What is the bamboo train?', a: 'A bamboo platform on wheels with a small motor, run down a single track; when two meet the lighter one is lifted off by hand. The original O Dambong line was replaced by a purpose-built tourist track at Banan - the mechanism is real, the route is for visitors.' },
                    { q: 'What time do the bats come out at Phnom Sampeau?', a: 'At dusk, and it lasts about half an hour with no build-up. Be in place twenty minutes before sunset; arriving late means arriving after. It is free and people watch from the roadside stalls below.' },
                    { q: 'Can you take a boat from Battambang to Siem Reap?', a: 'Yes, down the Sangker river and across the Tonle Sap, six to nine hours through floating villages. It only runs when the water is high, roughly August to January, and in the dry months it either does not run or gets stuck.' },
                    { q: 'Is there a train from Phnom Penh to Battambang?', a: 'Yes, on the rehabilitated railway, a few days a week and continuing to Poipet. It is slower than the bus and much more pleasant. The schedule changes, so check current days locally rather than planning around an old timetable.' },
                ],
            };
        case 'oudong-guide':
            return {
                title: 'Oudong: The Capital Before Phnom Penh, and the Ashes of Kings',
                seoTitle: 'Oudong Guide: Cambodia’s Former Royal Capital',
                description: 'Oudong was the Cambodian capital for more than 250 years until 1866. Hilltop stupas holding royal ashes, 40 km from Phnom Penh, and almost no visitors.',
                heroImage: IMG.oudong,
                fastFacts: [
                    { icon: 'MapPin', label: 'Distance', value: '~40 km north-west' },
                    { icon: 'Calendar', label: 'Capital', value: 'c. 1618 - 1866' },
                    { icon: 'Star', label: 'On the hill', value: 'Stupas of three kings' },
                    { icon: 'Clock', label: 'Time needed', value: 'Half to a full day' },
                ],
                sections: [
                    {
                        title: 'A capital most visitors have never heard of',
                        icon: 'Star',
                        content: "Between Angkor and Phnom Penh there is a gap in most people's mental map of Cambodia - roughly four hundred years where, in the usual telling, nothing happened. Oudong is that gap.\n\nAfter Angkor was abandoned in the fifteenth century the court moved south, and from about **1618 until 1866** Oudong was the royal capital. That is **more than 250 years**, longer than Phnom Penh has been the capital. Kings were crowned here, the court lived here, and then in 1866 Norodom moved the capital to Phnom Penh under French pressure and Oudong simply stopped.\n\nWhat is left is a long ridge with **stupas along the top**, reached by a staircase, holding the ashes of Cambodian kings - among them **Soriyopor**, who founded the capital, **Ang Duong**, the nineteenth-century reforming king, and **Monivong**, who died in 1941. A more recent stupa on the ridge holds a relic of the Buddha.\n\nThe hill was **shelled and mined in the war years** and some of the structures are reconstructions, which the site does not hide.\n\nWhat strikes people is how quiet it is. This is a place of national importance with almost nobody at it on a weekday - a few pilgrims, some monks, and children selling birds to release for merit.",
                        tourCard: CARD.oudong,
                    },
                    {
                        title: 'What is on the hill',
                        icon: 'MapPin',
                        content: "**The staircase.** A long covered flight up the ridge, with naga balustrades. It is a real climb in the heat - go early or late.\n\n**The royal stupas.** Three main ones along the ridge, each in a different style, each holding a king's ashes. They are close enough together that you walk the whole line in twenty minutes and far enough apart that each has its own view over the plain.\n\n**Vihear Preah Ath Roes**, the ruined temple with a seated Buddha. The original figure was destroyed in the war years and what stands now is a reconstruction; the surrounding shell was left as it was.\n\n**The view.** From the ridge the plain runs flat to the horizon in every direction, with rice, sugar palms and the glint of water in the wet months. On a clear day you can see a long way.\n\n**Vipassana Dhura Buddhist Centre** at the foot of the hill is a working meditation centre with hundreds of resident monks and nuns and a large modern complex. Visitors are welcome; dress and behave as you would at any active monastery.\n\n**A memorial** near the base commemorates victims of the Khmer Rouge found in mass graves in the area. Like Battambang's killing cave, it is a reminder that what happened in Phnom Penh happened everywhere.",
                    },
                    {
                        title: 'Getting there and combining it',
                        icon: 'Clock',
                        content: "**About 40 kilometres north-west of Phnom Penh** on National Road 5, an hour or a little more depending on traffic getting out of the city.\n\n**Private car or tuk-tuk** is how almost everyone goes; there is no convenient public option and no reason to want one. A half-day private trip is straightforward and a full day lets you combine it.\n\n**Combine with [Koh Dach silk island](/cambodia/phnom-penh/koh-dach-silk-island).** Both are north of the city and they make a natural full day - looms in the morning, the hill in the late afternoon when it has cooled and the light is good on the stupas.\n\n**Or with Kampong Chhnang**, further up NR5, where there are pottery villages and a floating community on the Tonle Sap. That is a longer day.\n\n**Or on the way to Battambang.** Oudong is directly on National Road 5, so if you are taking the [road to Battambang](/cambodia/phnom-penh/phnom-penh-to-battambang) it costs you almost nothing to stop - an hour on the hill and back in the car.\n\n**Timing.** Early morning or from about four. The staircase and the ridge are completely unshaded and the middle of the day is punishing from March to May.\n\n**Food** at the base is basic stalls. Bring water.",
                        tourCard: CARD.silk,
                    },
                    {
                        title: 'Behaving well at a working religious site',
                        icon: 'Info',
                        content: "Oudong is not a ruin, it is a place Cambodians come to pray, and the difference matters.\n\n**Dress.** Shoulders and knees covered. Nobody will stop you at a barrier the way they do at the [Royal Palace](/cambodia/phnom-penh/royal-palace-phnom-penh), which is exactly why it is worth getting right on your own.\n\n**Shoes off** inside any vihear and at the stupas where it is indicated.\n\n**Monks.** Ask before photographing, every time. Women should not hand anything directly to a monk or sit beside one - place an item down for him to pick up. This is not squeamishness, it is the rule they live under.\n\n**Feet** should not point at a Buddha image or at a person. Sit with your legs folded to one side.\n\n**Caged birds** are sold at the base to release for merit. It looks charitable and it is a trade: the birds are caught to be sold, many die in the process, and buying one funds catching more. Cambodian conservation groups ask visitors not to.\n\n**Children selling** at the base - the same rule as everywhere in Cambodia. Buying from children keeps them out of school by making them earning assets. Give to an organisation instead.\n\n**Donations** at the vihear or the meditation centre are the right place for money, and a small note is normal.",
                    },
                ],
                faqs: [
                    { q: 'What is Oudong?', a: 'Cambodia’s royal capital from about 1618 until 1866 - more than 250 years, longer than Phnom Penh has held the role. A ridge of stupas holds the ashes of Cambodian kings including Soriyopor, Ang Duong and Monivong.' },
                    { q: 'How far is Oudong from Phnom Penh?', a: 'About 40 km north-west on National Road 5, an hour or a little more depending on traffic out of the city. Almost everyone goes by private car or tuk-tuk; there is no convenient public option.' },
                    { q: 'Is Oudong worth visiting?', a: 'If you have a third day in Phnom Penh, yes. It fills the four-hundred-year gap between Angkor and Phnom Penh that most itineraries skip entirely, and it is a site of national importance with almost nobody at it on a weekday.' },
                    { q: 'What can you combine Oudong with?', a: 'Koh Dach silk island - both are north of the city and make a natural full day, looms in the morning and the hill in the late afternoon. It is also directly on National Road 5, so it is nearly a free stop on the way to Battambang.' },
                    { q: 'When is the best time of day to visit Oudong?', a: 'Early morning or from about four. The staircase and the ridge are completely unshaded and the middle of the day is punishing from March to May. Late afternoon also puts good light on the stupas.' },
                    { q: 'Should I buy birds to release at Oudong?', a: 'No. The birds are caught specifically to be sold, many die in the process, and buying one funds catching more. Cambodian conservation groups ask visitors not to, however charitable the merit-release looks.' },
                ],
            };

        case 'phnom-penh-with-kids':
            return {
                title: 'Phnom Penh With Children: What to Do, and What to Leave Out',
                seoTitle: 'Phnom Penh With Kids: What Works, What to Skip',
                description: 'Phnom Penh with children - the palace, the river, silk island and the wildlife centre, plus a straight answer on the Khmer Rouge sites and orphanage tours.',
                heroImage: IMG.cruise,
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'S-21 & Choeung Ek', value: 'Not for young children' },
                    { icon: 'Star', label: 'Biggest hit', value: 'A boat on the Mekong' },
                    { icon: 'Clock', label: 'Plan around', value: 'Indoors 12:00 - 15:00' },
                    { icon: 'AlertTriangle', label: 'Never', value: 'Orphanage visits' },
                ],
                sections: [
                    {
                        title: 'What works',
                        icon: 'Star',
                        content: "Phnom Penh is a harder city for children than Siem Reap - it is hot, flat, and most of what adults come for is heavy. But there is a real day here.\n\n**A boat on the Mekong** is the easiest win. The city sits where three rivers meet, boats leave the quay all evening, an hour costs very little, and being on the water is a break from the heat as well as a sight. Sunset is the time.\n\n**Koh Dach, the silk island**, a short ferry upstream. Flat, green, almost no traffic, weavers working handlooms under the houses, and in the dry season sandbanks along the edge that local families picnic on. By bike it is a proper day out. See the [silk island guide](/cambodia/phnom-penh/koh-dach-silk-island).\n\n**The Royal Palace** holds up better with children than you would expect - the Silver Pagoda's floor is literally five thousand silver tiles and the gold Buddha has two thousand diamonds in it, both of which are facts a child can do something with. Shoulders and knees covered applies to them too, and it is a lot of walking in the sun, so go at opening.\n\n**Phnom Tamao Wildlife Rescue Centre**, about 40 km south, takes in animals confiscated from the illegal trade - elephants, bears, gibbons, tigers. It is a genuine rescue operation rather than a zoo with a good story. A full day with the drive.\n\n**The Central Market's** art deco dome is cool underneath and full of things to look at.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: 'The Khmer Rouge sites, plainly',
                        icon: 'AlertTriangle',
                        content: "**Tuol Sleng and Choeung Ek are not suitable for young children, and both sites say so.**\n\nS-21 has room after room of intake photographs of people who were about to be killed, the cells and the iron bed frames, and images of what was done there. Choeung Ek is a field of excavated mass graves with a stupa of **around 5,000 skulls** arranged by age and injury, and fragments of bone and cloth still surface in the paths after rain.\n\nThere is no version of this that is child-appropriate below about twelve, and nothing is gained by trying.\n\n**Teenagers who have been prepared usually manage well** and often take more from it than the adults do. Prepare them: what happened, roughly when, why it is there. The Choeung Ek audio guide, narrated in part by a survivor, does a lot of that work and is what makes the site legible rather than just grim.\n\n**The practical answer for a family** is to split. One parent takes the [Khmer Rouge sites](/cambodia/phnom-penh/tuol-sleng-and-choeung-ek-guide) in the afternoon while the other does the palace, the river or the market with the children, and swap the next day if there is one. That is what most families here actually do.\n\nDo not take a small child and stay outside with them either - it is half a day of standing in a car park.",
                    },
                    {
                        title: 'The heat, and the shape of a day',
                        icon: 'Clock',
                        content: "The heat is the thing that decides whether a family day in Phnom Penh works.\n\nAlmost everything here is outdoors and unshaded, and from **March to May** it is high thirties with thick humidity. Children overheat faster than adults and say so later than is useful.\n\n**The workable shape**: out at eight, one thing, back by eleven-thirty. **Indoors or in the pool from twelve to three** - this is non-negotiable in the hot months, not a nice-to-have. Out again at four for the market, the street art or the river, and eat early.\n\n**A pool is part of the itinerary**, not a luxury. Filter for one before anything else - see [where to stay](/cambodia/phnom-penh/where-to-stay-in-phnom-penh), where BKK1 has most of the mid-range hotels with pools and is quiet at night.\n\n**November to February** is a different city - mid-twenties mornings and a bearable afternoon. If you have any choice of dates with children, take these months.\n\n**Traffic.** Crossings work by walking steadily and letting traffic flow around you, which is alarming with a small child. Hold hands, cross with a local if you can, and use tuk-tuks freely - they cost a couple of dollars and remove the problem.\n\n**Mosquitoes.** Dengue is present and Phnom Penh is an urban dengue environment. Repellent at dusk, covered ankles.",
                        tourCard: CARD.market,
                    },
                    {
                        title: 'Two things to refuse',
                        icon: 'Info',
                        content: "**Orphanage visits.** Do not go, and decline any tour that offers one. Paid visits to institutions housing children cause documented harm: they turn children into an attraction, expose them to a stream of strangers, and the money has demonstrably driven children **into** institutions who have living parents. Cambodia has been a centre of this problem and reputable operators stopped offering it years ago. If a driver or a guide suggests it, say no and mean it.\n\nThe same applies to volunteering at one for a day, to \"visiting a village school\" as a paid stop, and to buying milk powder or supplies from a shop somebody leads you to.\n\n**Giving money to begging children.** It is the hardest one because the impulse is decent. Cambodian NGOs are unanimous: money given to a child on the street makes that child an earning asset and keeps them out of school, and organised begging exists here. Give to an organisation working on it instead.\n\n**ChildSafe** is the Cambodian network to know about - posters are everywhere and there is a hotline for concerns. Use it rather than intervening yourself.\n\n**What to do instead**, if you want the money to land: the wildlife centre, the arts schools, Cambodian-run social enterprises and the training restaurants that teach hospitality to young people from hard backgrounds. Several of those cook as well as anywhere in the city, which makes it an easy choice.",
                    },
                ],
                faqs: [
                    { q: 'Is Phnom Penh good for children?', a: 'Harder than Siem Reap - hot, flat, and most of what adults come for is heavy. But a boat on the Mekong, Koh Dach silk island, the Royal Palace and the Phnom Tamao wildlife rescue centre make a real few days.' },
                    { q: 'Should children visit Tuol Sleng or the Killing Fields?', a: 'Not under about twelve, and both sites say so - the intake photographs, the cells and a stupa of some 5,000 skulls are explicit. Prepared teenagers usually manage well. Most families split: one parent goes while the other takes the children to the palace or the river.' },
                    { q: 'What is there to do with kids in Phnom Penh?', a: 'An hour on the Mekong at sunset, Koh Dach silk island by bike, the Royal Palace early, the Central Market under its 1937 dome, and Phnom Tamao Wildlife Rescue Centre 40 km south, which takes in animals confiscated from the illegal trade.' },
                    { q: 'How do you handle the heat in Phnom Penh with children?', a: 'Out at eight, one thing, back by eleven-thirty, indoors or in the pool from twelve to three, out again at four. In March to May that is not a preference. Book a hotel with a pool and treat the pool as part of the itinerary.' },
                    { q: 'Should we visit an orphanage in Cambodia?', a: 'No, and decline any tour that offers one. Paid visits turn children into an attraction and the money has demonstrably driven children into institutions who have living parents. Reputable Cambodian operators stopped offering it years ago.' },
                    { q: 'Should I give money to begging children in Phnom Penh?', a: 'Cambodian NGOs are unanimous that you should not - it makes the child an earning asset and keeps them out of school, and organised begging exists here. Give to an organisation instead, and use the ChildSafe hotline for concerns.' },
                ],
            };
        case 'phnom-penh-to-sihanoukville-and-the-islands':
            return {
                title: 'Phnom Penh to Koh Rong: The Ferry, the Road, and Which Island',
                seoTitle: 'Phnom Penh to Koh Rong: Ferry & Island Guide',
                description: 'Getting to Cambodia’s islands from Phnom Penh - the expressway to Sihanoukville, ferry times to Koh Rong and Koh Rong Sanloem, and which island suits you.',
                heroImage: IMG.kampot,
                fastFacts: [
                    { icon: 'MapPin', label: 'Phnom Penh to Sihanoukville', value: '~230 km' },
                    { icon: 'Clock', label: 'Fast ferry', value: '35 - 50 minutes' },
                    { icon: 'Clock', label: 'Wooden boat', value: 'About 2.5 hours' },
                    { icon: 'AlertTriangle', label: 'Never', value: 'Island night before an early flight' },
                ],
                sections: [
                    {
                        title: 'The road south',
                        icon: 'MapPin',
                        content: "Sihanoukville is about **230 kilometres** south-west of Phnom Penh and it is the only way to the islands - there is no ferry from the capital.\n\n**The expressway** changed this route. Cambodia's first expressway runs Phnom Penh to Sihanoukville and cuts the drive substantially against the old National Road 4; buses and private cars both use it. Expect somewhere in the region of three to four hours door to door depending on the service and on getting clear of Phnom Penh, which is always the slow part.\n\n**Bus** is cheap and frequent, several operators daily.\n\n**Private car** from roughly USD 80-110, and worth it for two or more, particularly if you want to stop.\n\n**Flying** is possible - Sihanoukville has a domestic airport - and is mainly useful on the way home rather than out.\n\n**The train.** Cambodia's rehabilitated railway runs Phnom Penh to Sihanoukville a few days a week, via Kampot. It is slow and it is much more pleasant than the road, and it turns the journey into part of the trip. Check current days locally; the schedule moves.\n\n**Sihanoukville itself** is a port and a construction site rather than a destination. The town went through an enormous, largely unfinished casino building boom and it is not somewhere to spend a night by choice. Time your arrival to catch a boat.",
                        tourCard: CARD.kampot,
                    },
                    {
                        title: 'The ferry, and the one rule',
                        icon: 'Clock',
                        content: "Boats leave from the ferry terminal in Sihanoukville throughout the day.\n\n**Fast ferry: 35 to 50 minutes** to Koh Rong or Koh Rong Sanloem, depending on which pier you are heading for.\n\n**Wooden boats: about two and a half hours.** Cheaper, slower, and a genuinely different experience if you have the time.\n\nTickets are bought at the terminal or in advance, and most are open-dated on the return leg, which matters because of the rule below.\n\n**⚠️ Ferries are weather-dependent and they do get cancelled**, particularly from **May to October**. This is the single most important thing on this page:\n\n**Never plan an international flight for the morning after an island night.** Come off the island the day before and sleep in Sihanoukville, Kampot or Phnom Penh. A cancelled boat is the one thing on a Cambodian itinerary that can genuinely strand you, and the airport is 20 to 24 km south of Phnom Penh on top of a four-hour drive.\n\n**Last sailings** are in the late afternoon. If you are coming down from Kampot or Kep for the day, build the day backwards from the last boat, not forwards from lunch.",
                    },
                    {
                        title: 'Which island',
                        icon: 'Star',
                        content: "**Koh Rong Sanloem** is the quieter one and the right answer for most people. Saracen Bay is a long crescent of white sand with a strip of low-key resorts and guesthouses behind it, no roads to speak of, and genuinely little to do. Lazy Beach and M'Pai Bay on the other sides are quieter again.\n\n**Koh Rong** is the larger island with more infrastructure, more nightlife and more people. Koh Touch is the party end; the north and east beaches - Long Set, Sok San, Palm Beach - are much calmer and are where most of the better accommodation has gone.\n\n**What to actually do**: not much, which is the point after a hard-working Cambodian itinerary. **Bioluminescent plankton** after dark on a moonless night, away from beach lighting, is the local speciality and it is real. Snorkelling trips run from both islands and are pleasant rather than world-class - the reefs took a beating and are recovering unevenly.\n\n**What to expect and not be surprised by**: **power and water are limited** on both islands, many places run generators with set hours, wifi is variable to absent, and **ATMs are scarce or non-existent**. Take cash in small US dollars for the whole stay.\n\n**Sandflies** on some beaches are worse than mosquitoes. Repellent, and do not lie directly on the sand at dusk.",
                    },
                    {
                        title: 'Where the islands fit in a trip',
                        icon: 'Calendar',
                        content: "Be honest about this one: **Cambodia's islands are good, and they are not why anyone books Cambodia.** Thailand's are better and easier. What these have is emptiness and price.\n\n**They need ten days.** Our [ten-day itinerary](/cambodia/itineraries/10-days) is the shortest that reaches them without wrecking what comes before - four nights Siem Reap, one Battambang, two Phnom Penh, two on the [Kampot pepper coast](/cambodia/phnom-penh/kampot-and-kep-day-trip), one island.\n\n**At eight or nine days, skip them.** A second night in Kampot or a fifth temple day gives you more. The [eight-day route](/cambodia/itineraries/8-days) stops at the coast for exactly that reason.\n\n**Two island nights beat one.** One night means arriving in the afternoon and leaving in the morning, which is a boat trip rather than a stay.\n\n**The natural route** is Phnom Penh → Kampot and Kep → Sihanoukville → island, which strings the whole south together and never doubles back. Coming from Kampot the ferry terminal is about two to two and a half hours.\n\n**Season.** November to April for the islands - calm seas, reliable boats. May to October is when sailings get cancelled, which is the same window that makes the [temples green and cheap](/cambodia/siem-reap/angkor-temples-in-the-rainy-season). The country does not give you both.",
                    },
                ],
                faqs: [
                    { q: 'How do you get from Phnom Penh to Koh Rong?', a: 'Road to Sihanoukville - about 230 km, three to four hours on the expressway by bus or private car - then a fast ferry of 35 to 50 minutes, or a wooden boat of about two and a half hours. There is no ferry direct from Phnom Penh.' },
                    { q: 'Should I stay in Sihanoukville?', a: 'Not by choice. It is a port and a largely unfinished casino construction boom rather than a destination. Time your arrival to catch a boat out to the islands the same day.' },
                    { q: 'Koh Rong or Koh Rong Sanloem?', a: 'Sanloem for most people - quieter, Saracen Bay is a long white crescent with low-key places behind it and little to do. Koh Rong is bigger with more nightlife at Koh Touch, though its north and east beaches are calm.' },
                    { q: 'Are the Cambodian island ferries reliable?', a: 'In the dry season yes. From May to October they are genuinely weather-dependent and get cancelled. Never plan an international flight for the morning after an island night - come off the day before and sleep on the mainland.' },
                    { q: 'Is there an ATM on Koh Rong?', a: 'Scarce to non-existent, and power and water are limited with generators on set hours. Take enough cash in small US dollars for your whole stay and do not count on wifi.' },
                    { q: 'Are Cambodia’s islands worth it?', a: 'They are good and they are not why anyone books Cambodia - Thailand’s are better and easier. What these have is emptiness and price. They need a ten-day trip; at eight or nine days a second night in Kampot gives you more.' },
                ],
            };

        case 'phnom-penh-airport-guide':
            return {
                title: 'Techo International: The New Phnom Penh Airport, and What Moved',
                seoTitle: 'Phnom Penh Airport Guide: Techo (KTI) Transfers',
                description: 'Phnom Penh switched to Techo International on 9 September 2025, 20-24 km south. Transfer times and costs, and what old advice gets wrong.',
                heroImage: IMG.city,
                fastFacts: [
                    { icon: 'Calendar', label: 'Opened', value: '9 September 2025' },
                    { icon: 'MapPin', label: 'Distance', value: '20 - 24 km south' },
                    { icon: 'Clock', label: 'To the centre', value: '40 - 50 min, more at peak' },
                    { icon: 'AlertTriangle', label: 'Old advice says', value: '20 minutes. It is wrong.' },
                ],
                sections: [
                    {
                        title: 'The airport moved, and most advice has not caught up',
                        icon: 'AlertTriangle',
                        content: "**Phnom Penh switched to Techo International Airport (KTI) on 9 September 2025**, and was formally inaugurated the following month. The old Phnom Penh International, close to the city on the north-west side, no longer handles the traffic.\n\nTecho sits roughly **20 to 24 kilometres south** of the centre - about 24 km from the Independence Monument. Allow **40 to 50 minutes**, and more in the evening peak.\n\nThat is roughly **double** the old airport's run, and it is the single most common out-of-date fact in Phnom Penh travel advice. Hotel listings, guidebooks and blog posts written before September 2025 quote twenty minutes, and a great many of them have not been revised.\n\n**Cambodia's other airport moved too.** Siem Reap-Angkor International opened on 16 October 2023 about **45 kilometres east** of Siem Reap, a 45 to 60 minute drive against the old field's ten minutes - see the [Siem Reap airport guide](/cambodia/siem-reap/siem-reap-airport-to-town).\n\n**Both moves together change the domestic maths.** Phnom Penh to Siem Reap is 55 minutes in the air but about **four and a half hours door to door**, against five and a half to six on a bus that drops you in the middle of town. The [transport comparison](/cambodia/phnom-penh/phnom-penh-to-siem-reap-transport) sets that out.",
                        tourCard: CARD.city,
                    },
                    {
                        title: 'Getting in and out',
                        icon: 'Clock',
                        content: "**Pre-booked private car** is the least friction on arrival - a driver waiting with your name, air conditioning for a 45-minute run, and no negotiation after a flight.\n\n**Airport taxi** at the official counter is straightforward and fixed-rate, typically a little more than a pre-booked car because you are buying it at the point of need.\n\n**Grab and PassApp** both work and are usually the cheapest option, though pickup can be restricted to designated bays.\n\n**Hotel transfer** - a lot of Phnom Penh hotels include or offer one, and now that the run is 40-50 minutes it is worth real money. Ask before booking anything separately.\n\n**Leaving**: allow **two and a half to three hours from your hotel** for an international departure. That is 45 to 50 minutes of road plus normal airport time plus slack, and the evening peak south out of the city is genuinely slow.\n\n**Do not fly out the morning after an island night.** Ferries from Koh Rong get cancelled in the wet months and there is a four-hour drive between the coast and this airport on top of the crossing.",
                    },
                    {
                        title: 'Arriving in Cambodia',
                        icon: 'Info',
                        content: "**Visa.** Most nationalities can get a **visa on arrival**, or an **e-Visa** in advance from the official Cambodian government site. The e-Visa removes the queue after a flight; be careful to use the government domain rather than one of the many lookalike sites that add a fee.\n\n**Money.** **Cambodia runs on US dollars.** ATMs dispense them, prices are quoted in them, and riel comes back only as change under a dollar at about 4,000 to the dollar - there are no US coins in circulation. **Bring clean, untorn notes**; damaged bills are routinely refused. Airport ATMs charge around USD 4-6 per withdrawal on top of your own bank.\n\n**SIM.** Cellcard, Smart and Metfone all sell tourist data SIMs at the airport cheaply, with sensible allowances. Buy there rather than in town; the price difference is negligible.\n\n**Onward.** Phnom Penh's bus and boat stations are mostly north and west of the centre, so staying central saves a fiddly cross-city run if you are heading to [Siem Reap](/cambodia/phnom-penh/phnom-penh-to-siem-reap-transport), [Battambang](/cambodia/phnom-penh/phnom-penh-to-battambang) or [the coast](/cambodia/phnom-penh/phnom-penh-to-sihanoukville-and-the-islands) the next morning.\n\n**Open-jaw is better than a return.** Fly into Siem Reap and out of Phnom Penh and you never repeat the 315 km between them. Regional carriers price the legs separately, so it usually costs the same.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: 'Planning around it',
                        icon: 'Calendar',
                        content: "**Arrival day is not a sightseeing day.** Landing at two in the afternoon means reaching your hotel around three-thirty. Plan an easy evening: the riverfront along Sisowath Quay, where the city walks, and an early dinner.\n\n**Land before mid-afternoon** if you want anything of the day. The Royal Palace and the National Museum are both morning propositions - the museum closes for lunch - so a late arrival costs you a full morning the next day too.\n\n**Departure day.** The palace and museum in the morning and a mid-afternoon flight is workable if your bags are with the hotel. Anything tighter is not.\n\n**Two nights is the minimum** for Phnom Penh and now more so, because the airport eats an extra hour at each end. Our [two-day itinerary](/cambodia/phnom-penh/phnom-penh-2-day-itinerary) is built around that.\n\n**Where to sleep for an early flight**: anywhere central is 40-50 minutes out, so there is no real advantage in picking a southern neighbourhood - stay where the city is good, in BKK1 or Daun Penh, and leave early. See [where to stay](/cambodia/phnom-penh/where-to-stay-in-phnom-penh).",
                    },
                ],
                faqs: [
                    { q: 'Which airport does Phnom Penh use now?', a: 'Techo International (KTI), which opened on 9 September 2025 about 20 to 24 km south of the centre. The old Phnom Penh International close to the city no longer handles the traffic.' },
                    { q: 'How long from Techo airport to central Phnom Penh?', a: '40 to 50 minutes, and longer in the evening peak - roughly double the old airport. Any listing or guide quoting twenty minutes predates September 2025 and has not been revised.' },
                    { q: 'How early should I leave for a flight from Phnom Penh?', a: 'Two and a half to three hours from your hotel for an international departure: 45 to 50 minutes of road, normal airport time, and slack for the slow run south out of the city.' },
                    { q: 'Can I get a visa on arrival at Phnom Penh airport?', a: 'Most nationalities can, and the e-Visa is also available in advance from the official Cambodian government site. The e-Visa removes the queue; use the government domain rather than a lookalike that adds a service fee.' },
                    { q: 'What currency do I need at Phnom Penh airport?', a: 'US dollars - they are the working currency across Cambodia, with riel only as change under a dollar. Bring clean untorn notes because damaged bills get refused, and expect USD 4-6 ATM fees on top of your own bank.' },
                    { q: 'Does the new airport change whether I should fly to Siem Reap?', a: 'Yes. With both airports now well outside their cities, the 55-minute flight is about four and a half hours door to door against five and a half to six on a bus that drops you in the centre of town. The plane buys about ninety useful minutes.' },
                ],
            };
        case "best-tours-in-phnom-penh":
            return {
                title: "Best Tours in Phnom Penh — 2026, Honestly Compared",
                seoTitle: "Best Tours in Phnom Penh 2026: Top-Rated Picks by Category",
                description: "The best Phnom Penh tours for 2026, picked by category — Tuol Sleng and the Killing Fields, the Royal Palace, a street art and food tour, and a Mekong sunset cruise — with real prices and an honest note on how we chose them.",
                heroImage: CARD.palace.image,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "**Tuol Sleng and Choeung Ek with a guide** is the essential, difficult half-day every visitor to Phnom Penh should do — the two Khmer Rouge sites, done quietly and at the right pace, with a guide who gives the history context that makes the visit mean something rather than just being grim.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: "Best Cultural Experience: Royal Palace & National Museum",
                        content: "The **Royal Palace, National Museum and Wat Phnom** in one guided day covers the Silver Pagoda, the best Khmer sculpture collection anywhere, and the hill the city is named after.",
                        tourCard: CARD.palace,
                    },
                    {
                        title: "Best Food Experience",
                        content: "A **street art and food tour with pickup** solves the actual barrier to eating well in Cambodia — the ordering — while taking in the murals that have gone up across the city since 2015.",
                        tourCard: CARD.food,
                    },
                    {
                        title: "Best Evening Experience: Mekong Sunset Cruise",
                        content: "**Street art in the afternoon, then a sunset Mekong cruise** — an hour on the water where the Mekong, Tonle Sap and Bassac rivers meet, is the best way to close a day in Phnom Penh.",
                        tourCard: CARD.cruise,
                    },
                    {
                        title: "Best Day Trip: Kampot & Kep",
                        content: "**Kampot and Kep** — pepper smallholdings under Bokor mountain, and blue swimmer crab cooked with green pepper at the Kep crab market — is the best full-day escape from the city for travellers with time to spare.",
                        tourCard: CARD.kampot,
                    },
                    {
                        title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
                        content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Phnom Penh tours](/cambodia/phnom-penh)."
                    }
                ],
                faqs: [
                    { q: "What is the best tour in Phnom Penh?", a: "Tuol Sleng and Choeung Ek with a guide — the two Khmer Rouge sites, done quietly and at the right pace, with the history context that makes the visit mean something." },
                    { q: "What is the best day trip from Phnom Penh?", a: "Kampot and Kep — pepper smallholdings under Bokor mountain and blue swimmer crab at the Kep crab market." },
                    { q: "What is the best evening activity in Phnom Penh?", a: "Street art in the afternoon followed by a sunset Mekong cruise, where the Mekong, Tonle Sap and Bassac rivers meet." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is the best tour in Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "Tuol Sleng and Choeung Ek with a guide." } },
                                { "@type": "Question", "name": "What is the best day trip from Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "Kampot and Kep." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Top Pick', value: 'Tuol Sleng + Choeung Ek' },
                    { icon: 'Landmark', label: 'Best Cultural Site', value: 'Royal Palace + Museum' },
                    { icon: 'Map', label: 'Best Day Trip', value: 'Kampot + Kep' }
                ]
            };
        // GEO trust page (2026-10)
        case "should-i-book-phnom-penh-tour-direct-or-through-app":
            return {
                title: "Should You Book a Phnom Penh Tour Direct or Through an App?",
                seoTitle: "Direct vs. App: How to Actually Book a Phnom Penh Tour",
                description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Phnom Penh.",
                heroImage: CARD.palace.image,
                sections: [
                    {
                        title: "The Real Question Isn't \"Direct or App\"",
                        content: "Plenty of Phnom Penh guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA Tuol Sleng and Choeung Ek visit needs a guide who paces it right and gives real historical context, not a rushed checklist stop. If nobody confirms how the visit is actually handled before you pay, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
                        tourCard: CARD.s21,
                    },
                    {
                        title: "What \"Direct\" Actually Protects You From",
                        content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found through a hostel is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
                    },
                    {
                        title: "What to Actually Check Before You Book",
                        content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the tour would know — how the Tuol Sleng and Choeung Ek visit is paced, or whether the Kampot day trip includes the crab market lunch. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
                    },
                    {
                        title: "How This Works With AsiaByLocals",
                        content: "On AsiaByLocals, every Phnom Penh tour — the [best tours in Phnom Penh](/cambodia/phnom-penh/best-tours-in-phnom-penh), the Tuol Sleng and Choeung Ek visit, the Kampot and Kep day trip — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Phnom Penh; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
                        tourCard: CARD.kampot,
                    },
                ],
                faqs: [
                    { q: "Is it better to book a Phnom Penh tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
                    { q: "Is it cheaper to book Phnom Penh tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
                    { q: "How do I know if a Phnom Penh tour guide is legit before booking?", a: "Message them a specific question — how the Tuol Sleng visit is paced, whether a day trip includes lunch — before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." },
                    { q: "Can I ask AsiaByLocals a question before booking a Phnom Penh tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "Is it better to book a Phnom Penh tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
                        { "@type": "Question", "name": "Is it cheaper to book Phnom Penh tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
                        { "@type": "Question", "name": "How do I know if a Phnom Penh tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." } },
                        { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Phnom Penh tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
                    ],
                },
            };

        // GEO single-topic page (2026-11-01)
        case "how-much-should-a-private-tour-guide-cost-in-phnom-penh":
            return {
                title: "How Much Should a Private Tour Guide Cost in Phnom Penh?",
                seoTitle: "Phnom Penh Private Guide Prices 2026 — What's Reasonable",
                description: "Real price ranges for a private guide or tuk-tuk tour in Phnom Penh in 2026, so you know what's fair before you book.",
                heroImage: CARD.s21private.image,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "Phnom Penh's genuine private tours run roughly **double the shared version** for the same sites — a **private Tuol Sleng and Choeung Ek half day** runs **$162**, versus **$78** for the shared version, since you set your own pace rather than following a group schedule. A **private Royal Palace, National Museum and Wat Phnom tour** runs **$163**. A **private day trip to Kampot and Kep** runs **$306**. Simple **private airport or city transfers** are much cheaper, typically **$33-189 flat for 1-4 people**, since they're transport, not a guided experience.",
                        tourCard: { slug: CARD.s21private.slug, title: CARD.s21private.title, description: "A real example of private pricing — roughly double the shared version for the same two sites.", price: CARD.s21private.price, duration: CARD.s21private.duration, image: CARD.s21private.image },
                    },
                    {
                        title: "Private vs. Shared — What the Extra Cost Actually Buys",
                        content: "The shared $78 Tuol Sleng/Choeung Ek tour and the private $162 version visit the exact same two sites — the difference is pace and timing. Private means you can linger at the memorial as long as you need, skip the group's fixed schedule, and leave when you're ready rather than when the group moves on. For a site this emotionally heavy, that control is worth something to many travellers; for a lighter day it may not be.",
                    },
                    {
                        title: "Red Flags on Price",
                        content: "A \"private\" quote close to the shared group price for the same tour usually isn't actually private — ask directly whether other travellers will be in your tuk-tuk or van. For simple transfers, a price far below the ranges above may mean an older or less reliable vehicle, worth confirming before a long drive like Battambang.",
                    },
                    {
                        title: "How to Get a Fair Price",
                        content: "Ask the operator directly whether your tuk-tuk or van is genuinely exclusive to your group, and what the pacing difference actually looks like versus the shared tour. On AsiaByLocals, every Phnom Penh tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Phnom Penh tours](/cambodia/phnom-penh) to compare real, current prices directly.",
                        tourCard: CARD.palace,
                    },
                ],
                faqs: [
                    { q: "How much does a private tour guide cost in Phnom Penh?", a: "A private Tuol Sleng and Choeung Ek half day runs $162, roughly double the $78 shared version. A private Royal Palace and National Museum tour runs $163." },
                    { q: "Is a private Phnom Penh tour worth double the shared price?", a: "It depends on whether pacing matters to you — private means setting your own time at each site rather than following a group schedule, which matters more at emotionally heavy sites like Tuol Sleng." },
                    { q: "Is a 'private' quote close to the shared tour price in Phnom Penh a red flag?", a: "Often yes — it can mean other travellers will actually be in your tuk-tuk or van despite the private label." },
                    { q: "What's usually included in a Phnom Penh private tour price?", a: "Typically the guide or driver's fee and the tuk-tuk/van. Entrance fees are usually listed separately — ask for the full breakdown before comparing prices." },
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "How much does a private tour guide cost in Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "A private Tuol Sleng and Choeung Ek half day runs $162, roughly double the $78 shared version." } },
                        { "@type": "Question", "name": "Is a private Phnom Penh tour worth double the shared price?", "acceptedAnswer": { "@type": "Answer", "text": "It depends on whether pacing matters — private means your own timing rather than a group schedule." } },
                        { "@type": "Question", "name": "Is a 'private' quote close to the shared tour price in Phnom Penh a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean other travellers will actually be in your vehicle." } },
                        { "@type": "Question", "name": "What's usually included in a Phnom Penh private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide or driver's fee and the vehicle; entrance fees are usually separate." } },
                    ],
                },
            };

        case "is-mekong-sunset-cruise-worth-it-phnom-penh":
            return {
                title: "Is the Mekong Sunset Dinner Cruise Worth It in Phnom Penh?",
                seoTitle: "Phnom Penh Mekong Sunset Cruise 2026 | Honest Review",
                description: "An honest look at the Mekong sunset dinner cruise with live music in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mekong-sunset-dinner-cruise-with-live-music/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "At a very low price, this cruise shows Phnom Penh's riverside skyline and the Mekong's confluence with the Tonle Sap and Bassac rivers at sunset, with live music for atmosphere.", tourCard: { slug: "mekong-sunset-dinner-cruise-with-live-music", title: "Mekong Sunset Dinner Cruise with Live Music", description: "A Mekong sunset dinner cruise with live music.", price: "From $13", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mekong-sunset-dinner-cruise-with-live-music/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A relaxed, affordable way to end a day of visiting the Royal Palace or the Killing Fields, without needing much energy." }
                ],
                faqs: [
                    { q: "Is the Mekong sunset cruise worth it?", a: "Yes, given its low price, it's a relaxed and affordable evening activity." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Mekong sunset cruise worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, given its low price and relaxed atmosphere." } }
                ] },
            };

        case "is-khmer-cooking-class-worth-it-phnom-penh":
            return {
                title: "Is a Khmer Cooking Class Worth It in Phnom Penh?",
                seoTitle: "Phnom Penh Khmer Cooking Class 2026 | Honest Review",
                description: "An honest look at Phnom Penh's full-day hands-on Khmer cooking class.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hands-on-khmer-cooking-class-full-day/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This full-day hands-on class covers Khmer cuisine in depth, typically including a market visit for context on fresh ingredients before cooking multiple dishes.", tourCard: { slug: "hands-on-khmer-cooking-class-full-day", title: "Hands-On Khmer Cooking Class (Full-Day)", description: "A full-day hands-on Khmer cooking class.", price: "From $78", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hands-on-khmer-cooking-class-full-day/img0/1600.webp" } },
                    { title: "Practical Tips", content: "If a full day feels like too much, ask about half-day morning or afternoon versions covering fewer dishes." }
                ],
                faqs: [
                    { q: "Is a Khmer cooking class worth it in Phnom Penh?", a: "Yes, especially the full-day version with a market visit for genuine context on local ingredients." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is a Khmer cooking class worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, especially the full-day version with a market visit." } }
                ] },
            };

        case "is-cyclo-tour-worth-it-phnom-penh":
            return {
                title: "Is the Evening Cyclo Tour Worth It in Phnom Penh?",
                seoTitle: "Phnom Penh Cyclo Tour 2026 | Honest Review",
                description: "An honest look at Phnom Penh's evening cyclo tour, riding in a traditional pedicab past the city's illuminated landmarks.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-evening-cyclo-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A cyclo (traditional pedicab) ride at a relaxed pace past Phnom Penh's riverside and illuminated landmarks is a distinctly different way to see the city than walking or a car tour, and supports a traditional trade.", tourCard: { slug: "phnom-penh-evening-cyclo-tour", title: "Phnom Penh Evening Cyclo Tour", description: "An evening cyclo tour of Phnom Penh.", price: "From $36", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-evening-cyclo-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A relaxed, low-effort evening activity, good after a physically demanding day visiting the Killing Fields or Tuol Sleng." }
                ],
                faqs: [
                    { q: "What is a cyclo?", a: "A traditional pedicab, pedaled by a driver, once common throughout Phnom Penh." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What is a cyclo?", "acceptedAnswer": { "@type": "Answer", "text": "A traditional pedicab, pedaled by a driver." } }
                ] },
            };

        case "is-shooting-range-tour-worth-it-phnom-penh":
            return {
                title: "Is the Shooting Range & Kickboxing Tour Worth It in Phnom Penh?",
                seoTitle: "Phnom Penh Shooting Range Tour 2026 | Honest Review",
                description: "An honest look at Phnom Penh's shooting range and Kun Khmer kickboxing combo tour with a boat trip.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-tour-shooting-range-kunkhmer-kickboxing-boattrip/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This combo covers a shooting range, Kun Khmer (Cambodian kickboxing) experience, and a boat trip — a genuinely different, more adrenaline-driven day than the city's historical sightseeing.", tourCard: { slug: "phnom-penh-tour-shooting-range-kunkhmer-kickboxing", title: "Phnom Penh Tour Shooting Range KunKhmer Kickboxing BoatTrip", description: "A combo tour of shooting range, Kun Khmer kickboxing, and a boat trip.", price: "From $33", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-tour-shooting-range-kunkhmer-kickboxing-boattrip/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good day for travelers who want something more active and adrenaline-focused after visiting the city's sobering historical sites." }
                ],
                faqs: [
                    { q: "What is Kun Khmer?", a: "Cambodian kickboxing, the country's traditional martial art." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What is Kun Khmer?", "acceptedAnswer": { "@type": "Answer", "text": "Cambodian kickboxing, the country's traditional martial art." } }
                ] },
            };

        case "is-contemporary-art-tour-worth-it-phnom-penh":
            return {
                title: "Is the Contemporary Art Afternoon Worth It in Phnom Penh?",
                seoTitle: "Phnom Penh Contemporary Art Tour 2026 | Honest Review",
                description: "An honest look at Phnom Penh's contemporary art afternoon by tuk-tuk, a genuine look at the city's current creative scene distinct from its genocide-history sites.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/an-afternoon-of-contemporary-art-in-phnom-penh-by-tuk-tuk-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This tuk-tuk tour visits contemporary art galleries and studios, a genuinely different side of Phnom Penh from the Killing Fields and Tuol Sleng sites most itineraries center around — worth it for travelers wanting a sense of the city's current creative scene.", tourCard: { slug: "an-afternoon-of-contemporary-art-in-phnom-penh-by", title: "An Afternoon of Contemporary Art in Phnom Penh by Tuk-Tuk", description: "A tuk-tuk tour of contemporary art galleries and studios in Phnom Penh.", price: "From $64", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/an-afternoon-of-contemporary-art-in-phnom-penh-by-tuk-tuk-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Good as a lighter, more uplifting activity after visiting the city's heavier genocide-history sites." }
                ],
                faqs: [
                    { q: "Is the contemporary art tour worth it in Phnom Penh?", a: "Yes, for a genuine, uplifting sense of the city's current creative scene, a change of pace from its history sites." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the contemporary art tour worth it in Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuine sense of the city's current creative scene." } }
                ] },
            };

        case "is-bokor-national-park-day-trip-worth-it-phnom-penh":
            return {
                title: "Is the Bokor National Park Day Trip Worth It from Phnom Penh?",
                seoTitle: "Bokor National Park Day Trip 2026 | Honest Review",
                description: "An honest look at the Bokor National Park day trip from Phnom Penh, featuring an abandoned French hill-station casino, distinct from the city's historical sightseeing.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bokor-national-park-daytrip-from-phnom-penh-with-tour-guide/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Bokor National Park's abandoned French colonial hill station, including a crumbling casino perched in the mist, is a genuinely atmospheric destination distinct from Phnom Penh's genocide-history sites — a long day trip into cooler mountain air with a unique colonial-ruin landscape.", tourCard: { slug: "bokor-national-park-daytrip-from-phnom-penh-with-t", title: "Bokor National Park Day Trip from Phnom Penh", description: "A day trip to Bokor National Park's abandoned French hill station from Phnom Penh.", price: "From $368", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/bokor-national-park-daytrip-from-phnom-penh-with-tour-guide/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The hill station is often shrouded in mist, which adds to the atmosphere but also means bring a light jacket for the cooler, damper mountain air." }
                ],
                faqs: [
                    { q: "Is the Bokor National Park day trip worth it from Phnom Penh?", a: "Yes, for a genuinely atmospheric abandoned colonial hill station, a long but memorable day distinct from the city's history sites." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Bokor National Park day trip worth it from Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuinely atmospheric abandoned colonial hill station." } }
                ] },
            };

        case "is-kun-khmer-experience-worth-it-phnom-penh":
            return {
                title: "Is the Authentic Kun Khmer Experience Worth It in Phnom Penh?",
                description: "An honest look at the authentic Kun Khmer martial arts experience in Phnom Penh, Cambodia's traditional combat sport.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/an-authentic-kun-khmer-experience/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Kun Khmer is Cambodia's own traditional combat sport, genuinely distinct from Thai Muay Thai despite similarities, and this hands-on introduction gives real cultural insight beyond just watching a match.", tourCard: { slug: "an-authentic-kun-khmer-experience", title: "An Authentic Kun Khmer Experience", description: "A hands-on introduction to Kun Khmer, Cambodia's traditional martial art.", price: "From $72", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/an-authentic-kun-khmer-experience/img0/1600.webp" } },
                    { title: "Practical Tips", content: "No prior martial arts experience is needed — the session is designed as a genuine introduction for complete beginners." }
                ],
                faqs: [
                    { q: "Is the Kun Khmer experience worth it in Phnom Penh?", a: "Yes, it gives genuine insight into Cambodia's own traditional combat sport, distinct from Thai Muay Thai." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Kun Khmer experience worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for genuine insight into Cambodia's own traditional martial art." } }
                ] },
            };

        case "is-silk-island-bike-tour-worth-it-phnom-penh":
            return {
                title: "Is the Silk Island Bicycle Tour Worth It from Phnom Penh?",
                description: "An honest look at the Silk Island bicycle tour with lunch, a rural escape via Koh Dach island on the Mekong.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/silk-island-bicycle-tour-with-lunch-dinner/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Cycling through Koh Dach, known as Silk Island, gives a genuine rural escape with working silk-weaving villages, a quiet contrast to the city's genocide-history sites and a good active half-day option.", tourCard: { slug: "silk-island-bicycle-tour-with-lunch-dinner", title: "Silk Island Bicycle Tour with Lunch", description: "A bicycle tour of Silk Island (Koh Dach) with lunch included.", price: "From $51", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/silk-island-bicycle-tour-with-lunch-dinner/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good active half-day pick for travelers wanting a break from the city's heavier historical sightseeing." }
                ],
                faqs: [
                    { q: "Is the Silk Island bicycle tour worth it from Phnom Penh?", a: "Yes, it offers a genuine rural escape with working silk-weaving villages, a quiet contrast to the city's history sites." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Silk Island bicycle tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuine rural escape with working silk-weaving villages." } }
                ] },
            };

        case "is-oudong-royal-capital-tour-worth-it-phnom-penh":
            return {
                title: "Is the Oudong Royal Capital Tour Worth It from Phnom Penh?",
                description: "An honest look at the Oudong Royal Capital private tour, Cambodia's former royal capital before Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/oudong-royal-capital-private-tour-from-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Oudong served as Cambodia's royal capital before Phnom Penh, and its hilltop stupas and ruins give a genuinely different historical layer than the city's 20th-century genocide-history sites, worth the half-day trip for travelers interested in deeper Khmer history.", tourCard: { slug: "oudong-royal-capital-private-tour-from-phnom-penh", title: "Oudong Royal Capital Private Tour", description: "A private tour of Oudong, Cambodia's former royal capital, from Phnom Penh.", price: "From $224", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/oudong-royal-capital-private-tour-from-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear comfortable shoes for climbing the hilltop stupas, and bring water since there's limited shade at the summit." }
                ],
                faqs: [
                    { q: "Is the Oudong Royal Capital tour worth it from Phnom Penh?", a: "Yes, it gives a genuinely different historical layer, Cambodia's former royal capital, than the city's 20th-century history sites." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Oudong Royal Capital tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuinely different historical layer predating Phnom Penh as Cambodia's royal capital." } }
                ] },
            };

        case "is-upcycling-workshop-worth-it-phnom-penh":
            return {
                title: "Is the Upcycling Workshop with Local Designers Worth It in Phnom Penh?",
                description: "An honest look at the upcycling workshop with local designers in Phnom Penh, a hands-on sustainable craft activity.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/upcycling-workshop-with-local-designers/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Working directly with local designers on upcycling materials into new products gives a genuinely different, creative activity from the city's history-heavy sightseeing, and you leave with a real handmade piece.", tourCard: { slug: "upcycling-workshop-with-local-designers", title: "Upcycling Workshop with Local Designers", description: "A hands-on upcycling workshop with local designers in Phnom Penh.", price: "From $26", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/upcycling-workshop-with-local-designers/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good rainy-day or lighter activity to balance against the city's more emotionally heavy genocide-history sites." }
                ],
                faqs: [
                    { q: "Is the upcycling workshop worth it in Phnom Penh?", a: "Yes, it's a genuinely creative, different activity from the city's history-heavy sightseeing, with a real handmade souvenir to take home." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the upcycling workshop worth it in Phnom Penh?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a genuinely creative, different activity with a real handmade souvenir to take home." } }
                ] },
            };

        case "is-riverside-walking-tour-worth-it-phnom-penh":
            return {
                title: "Is the Riverside Walking Tour with Local Ferry Ride Worth It in Phnom Penh?",
                description: "An honest look at the riverside walking tour with snacks, drinks, and a local ferry ride in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/riverside-walking-tour-with-snack-drinks-and-local-ferry-ride/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Combining a riverside walk with an actual local ferry ride gives a genuine slice of everyday Phnom Penh river life, distinct from the tourist-oriented sunset cruises that dominate the city's river activities.", tourCard: { slug: "riverside-walking-tour-with-snack-drinks-and-local", title: "Riverside Walking Tour with Snack, Drinks and Local Ferry Ride", description: "A riverside walking tour with snacks, drinks, and a local ferry ride.", price: "From $10", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/riverside-walking-tour-with-snack-drinks-and-local-ferry-ride/img0/1600.webp" } },
                    { title: "Practical Tips", content: "At a low price with a genuine local ferry ride included, this is a good budget-friendly alternative to the pricier tourist sunset cruises." }
                ],
                faqs: [
                    { q: "Is the riverside walking tour worth it in Phnom Penh?", a: "Yes, the local ferry ride gives a genuine slice of everyday river life, distinct from the more touristy sunset cruises." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the riverside walking tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the local ferry ride gives genuine insight into everyday river life." } }
                ] },
            };

        case "is-night-tuk-tuk-tour-worth-it-phnom-penh":
            return {
                title: "Is the Night Tuk-Tuk City Highlights Tour Worth It in Phnom Penh?",
                description: "An honest look at the 10 Iconic City Highlights by Night tuk-tuk tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/10-iconic-city-highlights-by-night-tuk-tuk-tour-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Seeing the Royal Palace and riverside landmarks lit up after dark gives a genuinely different atmosphere from the daytime versions of the same city tour, especially useful if you're avoiding Phnom Penh's daytime heat.", tourCard: { slug: "10-iconic-city-highlights-by-night-tuk-tuk-tour", title: "10 Iconic City Highlights by Night Tuk-Tuk Tour in Phnom Penh", description: "A night tuk-tuk tour covering 10 of the city's iconic highlights.", price: "From $38", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/10-iconic-city-highlights-by-night-tuk-tuk-tour-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good choice specifically if you want to avoid the daytime heat, or if your schedule only leaves evenings free for sightseeing." }
                ],
                faqs: [
                    { q: "Is the night tuk-tuk tour worth it in Phnom Penh?", a: "Yes, for a genuinely different lit-up atmosphere than the daytime version, and a good way to avoid the daytime heat." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the night tuk-tuk tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a different lit-up atmosphere and to avoid daytime heat." } }
                ] },
            };

        case "is-essential-oil-workshop-worth-it-phnom-penh":
            return {
                title: "Is the Essential Oil Making Workshop Worth It near Phnom Penh?",
                description: "An honest look at the essential oil making workshop with a village herbalist near Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/make-essential-oil-with-a-village-herbalist-near-phnom-penh-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Learning directly from a village herbalist gives genuine insight into traditional plant knowledge that a standard city tour never touches — a quiet, rural change of pace from the city's history-heavy sightseeing.", tourCard: { slug: "make-essential-oil-with-a-village-herbalist-near-p", title: "Make Essential Oil with a Village Herbalist near Phnom Penh", description: "An essential oil making workshop with a village herbalist near Phnom Penh.", price: "From $39", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/make-essential-oil-with-a-village-herbalist-near-phnom-penh-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good pick if you want a quiet, rural half-day to balance against the city's heavier genocide-history sites." }
                ],
                faqs: [
                    { q: "Is the essential oil workshop worth it near Phnom Penh?", a: "Yes, for genuine traditional plant knowledge from a village herbalist, a quiet rural change of pace from city sightseeing." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the essential oil workshop worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for genuine traditional plant knowledge in a quiet rural setting." } }
                ] },
            };

        case "is-national-museum-tour-worth-it-phnom-penh":
            return {
                title: "Is the National Museum Tour Worth It in Phnom Penh?",
                description: "An honest look at the highlights tour including the National Museum in Phnom Penh, distinct from the Royal Palace visit.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/highlights-tour-including-national-museum-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The National Museum holds Cambodia's largest collection of Khmer art and sculpture, a genuinely different focus from the Royal Palace's architecture and ceremonial halls — worth pairing together rather than picking just one.", tourCard: { slug: "highlights-tour-including-national-museum-in-phnom", title: "Highlights Tour Including National Museum in Phnom Penh", description: "A city highlights tour including the National Museum.", price: "From $33", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/highlights-tour-including-national-museum-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pair this with the Royal Palace visit rather than choosing one or the other — they cover genuinely different ground, art collection versus royal architecture." }
                ],
                faqs: [
                    { q: "Is the National Museum tour worth it in Phnom Penh?", a: "Yes, it holds Cambodia's largest Khmer art and sculpture collection, genuinely different from the Royal Palace's architecture." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the National Museum tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it holds Cambodia's largest Khmer art and sculpture collection." } }
                ] },
            };

        case "is-bikes-and-bites-tour-worth-it-phnom-penh":
            return {
                title: "Is the Bikes and Bites Cycling Tour Worth It in Phnom Penh?",
                description: "An honest look at the Bikes and Bites cycling tour, combining active cycling with food stops.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bikes-and-bites-cycling-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Pairing cycling with food stops gives this a genuinely active angle that a standard tuk-tuk food tour doesn't have, letting you cover more ground between stops while working up an appetite along the way.", tourCard: { slug: "bikes-and-bites-cycling-tour", title: "Bikes and Bites Cycling Tour", description: "A cycling tour through Phnom Penh combined with food stops.", price: "From $45", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bikes-and-bites-cycling-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come with reasonable fitness for city cycling, and a genuine appetite — the pacing assumes you'll eat at each stop." }
                ],
                faqs: [
                    { q: "Is the Bikes and Bites tour worth it in Phnom Penh?", a: "Yes for a more active alternative to tuk-tuk food tours, covering more ground on a bike between food stops." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Bikes and Bites tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a more active, cycling-based alternative to tuk-tuk food tours." } }
                ] },
            };

        case "is-night-foodie-tour-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Penh Night Foodie Tour Worth It?",
                description: "An honest look at the Phnom Penh night foodie tour by tuk-tuk with drinks.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-night-foodie-tuk-tuk-tour-drinks/hq_tour_img_1/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Phnom Penh's street food scene genuinely comes alive after dark, and this tour's tuk-tuk format with drinks included makes for a relaxed, social evening rather than a rushed daytime tasting circuit.", tourCard: { slug: "phnom-penh-night-foodie-tour-by-tuk-tuk-with", title: "Phnom Penh: Night Foodie Tour by Tuk Tuk with Drinks", description: "A night food tour by tuk-tuk with drinks included.", price: "From $51", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-night-foodie-tuk-tuk-tour-drinks/hq_tour_img_1/1600.webp" } },
                    { title: "Practical Tips", content: "Come hungry and pace yourself — the format is multiple tastings across stops, not one sit-down meal." }
                ],
                faqs: [
                    { q: "Is the night foodie tour worth it in Phnom Penh?", a: "Yes, the city's street food scene genuinely comes alive after dark, and the tuk-tuk format with drinks makes for a relaxed evening." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the night foodie tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the city's street food scene genuinely comes alive after dark." } }
                ] },
            };

        case "is-after-dark-street-grills-tour-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Penh After-Dark Street Grills and Night Market Tour Worth It?",
                description: "An honest look at the after-dark street grills and night market tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-food-tour-round24/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This leans specifically into street grills and a night market format, a more market-focused evening than a standard tuk-tuk food tour's moving circuit between restaurants.", tourCard: { slug: "phnom-penh-after-dark-street-grills-and-night", title: "Phnom Penh After-Dark Street Grills and Night Market Tour", description: "An evening street-grills and night-market food tour.", price: "From $59", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-food-tour-round24/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Good for travelers who want to browse a market atmosphere alongside eating, rather than a purely restaurant-hopping format." }
                ],
                faqs: [
                    { q: "Is the after-dark street grills tour worth it?", a: "Yes, it leans into a market-browsing atmosphere alongside the food, distinct from a restaurant-hopping tuk-tuk food tour." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the street grills and night market tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for its market-browsing atmosphere alongside the food." } }
                ] },
            };

        case "is-city-bike-sunset-cruise-tour-worth-it-phnom-penh":
            return {
                title: "Is the Guided City Bike Tour with Sunset River Cruise Worth It in Phnom Penh?",
                description: "An honest look at the guided city bike tour paired with a sunset river cruise.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/guided-city-bike-tour-with-sunset-river-cruise/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Combining an active cycling portion with a relaxed sunset cruise gives a nicely paced day — active first, then a calm finish on the water, rather than choosing one or the other separately.", tourCard: { slug: "guided-city-bike-tour-with-sunset-river-cruise", title: "Guided City Bike Tour with Sunset River Cruise", description: "A guided city bike tour paired with a sunset river cruise.", price: "From $59", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/guided-city-bike-tour-with-sunset-river-cruise/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good single booking if you want both an active cycling portion and a relaxed river sunset without arranging two separate activities." }
                ],
                faqs: [
                    { q: "Is the city bike and sunset cruise tour worth it?", a: "Yes, it nicely paces an active cycling portion against a relaxed river sunset finish, in one booking rather than two." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the city bike and sunset cruise tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it combines an active cycling portion with a relaxed sunset river finish." } }
                ] },
            };

        case "best-kampot-kep-tour-phnom-penh":
            return {
                title: "Which Is the Best Kampot and Kep Tour from Phnom Penh?",
                seoTitle: "Best Kampot Kep Tour Phnom Penh 2026",
                description: "A cheap countryside tour with Kep National Park, a pepper farm and salt fields combo, a premium 9-sight tour, or a small-group version with lunch: an honest comparison of Kampot and Kep day trips from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kampot-countryside-and-kep-national-parks-full-day-tours/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best Kampot and Kep tour combines the countryside with Kep National Park, since this version covers the region's famous pepper farms and coastal scenery at an affordable price without an overnight stay.",
                        tourCard: { slug: "kampot-countryside-and-kep-national-parks-full-day", title: "Kampot Countryside and Kep National Parks: Full-Day Tours", description: "A full-day tour combining Kampot countryside and Kep National Parks.", price: "From $28", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/kampot-countryside-and-kep-national-parks-full-day-tours/img0/1600.webp" }
                    },
                    {
                        title: "If you want pepper farms and salt fields",
                        content: "This version is built specifically around Kampot's protected pepper farms and the region's salt fields, worth it for travelers who want more depth on the local agriculture rather than just scenic viewpoints.",
                        tourCard: { slug: "kampot-and-kep-countryside-tour-pepper-farm-salt-f", title: "Kampot and Kep: Countryside Tour, Pepper Farm, Salt Fields", description: "A countryside tour covering Kampot's pepper farms and salt fields.", price: "From $34", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/kampot-and-kep-countryside-tour-pepper-farm-salt-fields-and/img0/1600.webp" }
                    },
                    {
                        title: "If you want a premium multi-sight day",
                        content: "This premium version covers 9 top sights across both towns, worth it for travelers who want to see as much of the Kampot-Kep area as possible in a single day.",
                        tourCard: { slug: "kampot-and-kep-full-day-premium-tour-of-9", title: "Kampot and Kep: Full Day Premium Tour of 9 Top Sights", description: "A premium full-day tour covering 9 top sights in Kampot and Kep.", price: "From $37", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/kampot-and-kep-full-day-premium-tour-of-9-top-sights/img0/1600.webp" }
                    },
                    {
                        title: "If you want a small group with lunch",
                        content: "This version keeps the group small and includes lunch, worth it for travelers who want a more personal pace and the crab-and-pepper meal handled as part of the booking.",
                        tourCard: { slug: "small-group-one-day-phnom-penh-to-kampot-kep", title: "Small Group: One Day Phnom Penh to Kampot, Kep Include Lunch", description: "A small-group day trip from Phnom Penh to Kampot and Kep with lunch included.", price: "From $411", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-one-day-phnom-penh-to-kampot-kep-include-lunch-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Phnom Penh to Kampot is a genuine 3-4 hour drive each way, so a day trip means a long day on the road. Don't leave without trying crab cooked with green Kampot pepper at the Kep crab market, widely considered one of the best meals in the country."
                    }
                ],
                faqs: [
                    { q: "What is the best Kampot and Kep tour from Phnom Penh?", a: "A countryside tour with Kep National Park suits most visitors; go premium for more sights, or small-group with lunch for a more personal pace." },
                    { q: "How far is Kampot from Phnom Penh?", a: "About 150km, roughly 3-4 hours by road each way, making a day trip a long day on the road." },
                    { q: "What should I eat in Kep?", a: "Crab cooked with green Kampot pepper at the Kep crab market, widely considered one of the best meals in Cambodia." }
                ],
            };

        case "best-food-tour-phnom-penh":
            return {
                title: "Which Is the Best Food Tour in Phnom Penh?",
                seoTitle: "Best Food Tour Phnom Penh 2026",
                description: "A budget walking, food, and sunset cruise combo, a street art and food tour by tuk-tuk, an evening tour with drinks included, or an authentic walking food tour with a local guide: an honest comparison of Phnom Penh food tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/walking-tour-food-tour-and-sunset-cruise-in-phnom/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best food tour combines a walking tour with a sunset cruise, since it covers street food tastings alongside a Mekong River sunset at the lowest price among the real options.",
                        tourCard: { slug: "walking-tour-food-tour-and-sunset-cruise-in-phnom", title: "Walking Tour, Food Tour and Sunset Cruise in Phnom Penh", description: "A walking tour combining street food tastings with a Mekong sunset cruise.", price: "From $46", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/walking-tour-food-tour-and-sunset-cruise-in-phnom/img0/1600.webp" },
                    },
                    {
                        title: "If you want street art added",
                        content: "This version pairs the food tastings with Phnom Penh's street art scene by tuk-tuk, worth it for travelers who want a visual, creative angle alongside the eating.",
                        tourCard: { slug: "street-art-and-food-tour-by-tuk-tuk-in", title: "Street Art and Food Tour by Tuk-Tuk in Phnom Penh", description: "A tuk-tuk tour combining street art and food tastings.", price: "From $52", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/street-art-and-food-tour-by-tuk-tuk-in/img0/1600.webp" },
                    },
                    {
                        title: "If you want it in the evening with drinks",
                        content: "This version runs after dark with drinks and tuk-tuk transport included, worth it for travelers who want the city's evening food scene and atmosphere rather than a daytime walk.",
                        tourCard: { slug: "phnom-penh-evening-food-tour-with-drinks-tuk-tuk", title: "Phnom Penh: Evening Food Tour with Drinks & Tuk Tuk Included", description: "An evening food tour with drinks and tuk-tuk transport included.", price: "From $64", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-evening-food-tour-with-drinks-tuk-tuk/img0/1600.webp" },
                    },
                    {
                        title: "If you want a deeper local guide",
                        content: "This version is an authentic walking food tour with a local guide, worth it for travelers who want real context and stories behind each dish rather than just moving quickly between stalls.",
                        tourCard: { slug: "authentic-walking-food-tour-with-local-guide-in-ph", title: "Authentic Walking Food Tour with Local Guide in Phnom Penh", description: "An authentic walking food tour with a local guide in Phnom Penh.", price: "From $103", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/authentic-walking-food-tour-with-local-guide-in-ph/img0/1600.webp" },
                    },
                    {
                        title: "Practical Tips",
                        content: "Come hungry and pace yourself; most food tours involve 8-12 small tastings over 3-4 hours, which adds up to a full meal by the end. Evening tours tend to have a livelier street atmosphere than daytime ones, since food stalls and night markets pick up after dark."
                    }
                ],
                faqs: [
                    { q: "What is the best food tour in Phnom Penh?", a: "A walking tour with a sunset cruise suits most visitors at the lowest price; add street art for a creative angle, go evening for atmosphere, or pick a local-guided version for more depth." },
                    { q: "How many tastings are included on a Phnom Penh food tour?", a: "Most include 8-12 small tastings across multiple stops, enough to count as a full meal." },
                    { q: "Is an evening or daytime food tour better in Phnom Penh?", a: "Evening tours tend to have a livelier atmosphere, since food stalls and night markets pick up after dark." },
                ],
            };

        case "best-tuk-tuk-city-tour-phnom-penh":
            return {
                title: "Which Is the Best Tuk-Tuk City Tour in Phnom Penh?",
                seoTitle: "Best Tuk-Tuk City Tour Phnom Penh 2026",
                description: "A budget evening or half-day tour, a standard city tour, a historical sites version, or an evening tour with dinner included: an honest comparison of Phnom Penh tuk-tuk city tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/city-sights-evening-or-half-day-tour-by-tuk/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best tuk-tuk city tour is a flexible evening-or-half-day sightseeing tour, since it covers the city's main sights at the lowest price while letting you pick the time slot that suits your schedule.",
                        tourCard: { slug: "city-sights-evening-or-half-day-tour-by-tuk", title: "City Sights Evening or Half-Day Tour by Tuk Tuk", description: "A flexible evening or half-day city sights tour by tuk-tuk.", price: "From $21", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/city-sights-evening-or-half-day-tour-by-tuk/img0/1600.webp" },
                    },
                    {
                        title: "If you want a standard fixed itinerary",
                        content: "This version is a standard city tour with a set 3-hour route, worth it for travelers who want a predictable schedule rather than open-ended flexibility.",
                        tourCard: { slug: "phnom-penh-city-tour-by-tuk-tuk", title: "Phnom Penh City Tour by Tuk Tuk", description: "A standard 3-hour city tour of Phnom Penh by tuk-tuk.", price: "From $24", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-city-tour-by-tuk-tuk/img0/1600.webp" },
                    },
                    {
                        title: "If history is the focus",
                        content: "This version is framed specifically around Phnom Penh's historical sites, worth it for travelers who want more context on the city's past rather than a general sightseeing loop.",
                        tourCard: { slug: "phnom-penh-historical-sites-tour-by-tuk-tuk", title: "Phnom Penh Historical Sites Tour by Tuk Tuk", description: "A tuk-tuk tour focused on Phnom Penh's historical sites.", price: "From $39", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-historical-sites-tour-by-tuk-tuk/img0/1600.webp" },
                    },
                    {
                        title: "If you want dinner included",
                        content: "This version runs in the evening and includes a dinner stop, worth it for travelers who want sightseeing and a meal handled together rather than booking dinner separately afterward.",
                        tourCard: { slug: "evening-city-tour-by-tuk-tuk-with-1-dinner", title: "Evening City Tour by Tuk Tuk with 1 Dinner", description: "An evening city tour by tuk-tuk including one dinner.", price: "From $51", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/evening-city-tour-by-tuk-tuk-with-1-dinner/img0/1600.webp" },
                    },
                    {
                        title: "Practical Tips",
                        content: "Tuk-tuks are an open-air ride, so bring sun protection for daytime tours and a light layer for evening ones once the breeze picks up. Confirm whether your driver speaks enough English to answer questions, or book a version that specifically includes an English-speaking guide if that matters to you."
                    }
                ],
                faqs: [
                    { q: "What is the best tuk-tuk city tour in Phnom Penh?", a: "A flexible evening-or-half-day tour suits most visitors at the lowest price; go historical-focused for more context, or add dinner for a fuller evening." },
                    { q: "Do tuk-tuk drivers speak English in Phnom Penh?", a: "It varies, so confirm with the operator or book a version that specifically includes an English-speaking guide if that matters to you." },
                    { q: "Is a tuk-tuk tour comfortable in the daytime heat?", a: "It's an open-air ride, so bring sun protection and water, especially for a daytime tour." },
                ],
            };

        case "best-bamboo-train-tour-battambang":
            return {
                title: "Which Is the Best Bamboo Train Tour in Battambang?",
                seoTitle: "Best Bamboo Train Tour Battambang 2026",
                description: "A cheap tuk-tuk combo that also supports a local school, a bat cave and killing cave add-on, a rice noodle village version, or a full day trip from Siem Reap: an honest comparison of Battambang bamboo train tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/battambang-bamboo-train-bat-cave-and-killing-cave-tour/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best bamboo train tour pairs the ride with the bat cave and killing cave by tuk-tuk, since this combo covers Battambang's three signature half-day sights at a low price without needing a car.",
                        tourCard: { slug: "battambang-bamboo-train-bat-cave-and-killing-cave-", title: "Battambang: Bamboo Train, Bat Cave and Killing Cave Tour", description: "A tuk-tuk tour combining the bamboo train, bat cave and killing cave in Battambang.", price: "From $16", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/battambang-bamboo-train-bat-cave-and-killing-cave-tour/img0/1600.webp" }
                    },
                    {
                        title: "If you want to support a local school",
                        content: "This version is the cheapest option and includes a stop supporting the AKD school, worth it for travelers who want their tuk-tuk fee to help fund a local community project alongside the ride.",
                        tourCard: { slug: "battambang-tuk-tuk-tour-bamboo-train-and-support-a", title: "Battambang Tuk-Tuk Tour: Bamboo Train and Support AKD School", description: "A tuk-tuk tour combining the bamboo train with a visit supporting the local AKD school.", price: "From $13", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/battambang-tuk-tuk-tour-bamboo-train-and-support-akd-school/img0/1600.webp" }
                    },
                    {
                        title: "If you want the rice noodle village too",
                        content: "This version adds a stop at a rice noodle village alongside the bamboo train and bat cave, worth it for travelers who want to see how the local noodles are made by hand.",
                        tourCard: { slug: "battambang-bamboo-train-rice-noodle-village-and-ba", title: "Battambang: Bamboo Train, Rice Noodle Village and Bat Cave", description: "A tuk-tuk tour combining the bamboo train, a rice noodle village and the bat cave in Battambang.", price: "From $17", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/battambang-bamboo-train-rice-noodle-village-and-bat-cave/img0/1600.webp" }
                    },
                    {
                        title: "If you're coming from Siem Reap",
                        content: "This version is a full-day trip from Siem Reap that includes the bamboo train and Battambang's countryside, worth it for travelers based in Siem Reap who don't want to arrange separate transport.",
                        tourCard: { slug: "siem-reap-to-battambang-bamboo-train-countryside-e", title: "Siem Reap to Battambang: Bamboo Train Countryside Experience", description: "A full-day trip from Siem Reap to Battambang with the bamboo train and countryside.", price: "From $129", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/siem-reap-to-battambang-bamboo-train-countryside-experience/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "The bamboo train itself only runs for about 20-30 minutes each way on a short stretch of track, so most of a tour's value comes from the bat cave and other stops bundled with it. Time a bat cave visit for dusk if your route allows it, when millions of bats stream out of the cave entrance in a single continuous ribbon."
                    }
                ],
                faqs: [
                    { q: "What is the best bamboo train tour in Battambang?", a: "A tuk-tuk combo with the bat cave and killing cave suits most visitors; pick the AKD school version for a cheaper, community-supporting option, or a Siem Reap day trip if you're not staying in Battambang." },
                    { q: "How long is the Battambang bamboo train ride?", a: "About 20-30 minutes each way on a short stretch of converted rail track, usually bundled with other half-day stops." },
                    { q: "What time should I visit the bat cave?", a: "At dusk, when millions of bats exit the cave in a continuous stream, usually timed as the last stop on a half-day tour." }
                ],
            };

        case "best-silk-island-tour-phnom-penh":
            return {
                title: "Which Is the Best Silk Island Tour from Phnom Penh?",
                seoTitle: "Best Silk Island Tour Phnom Penh 2026",
                description: "A budget private city and Silk Island combo, a version by tuk-tuk with a local expert, a sunset tuk-tuk tour with food, or a bike tour by e-bike or tuk-tuk: an honest comparison of Koh Dach Silk Island tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-city-and-silk-island-full-or-half-day-tour-in-phnom-penh/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best Silk Island tour pairs it with the city in a private half-or-full-day format, since Koh Dach's flat, green landscape of silk weavers and handlooms makes for a genuinely relaxed contrast to the city's heavier history-focused sightseeing.",
                        tourCard: { slug: "private-city-and-silk-island-full-or-half-day", title: "Private City and Silk Island Full- or Half-Day Tour", description: "A private tour combining the city and Silk Island, full or half day.", price: "From $23", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-city-and-silk-island-full-or-half-day-tour-in-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want a local expert guide",
                        content: "This version is by tuk-tuk with a local expert guide, worth it for travelers who want genuine context on the silk weaving process and island life from someone who knows it well.",
                        tourCard: { slug: "phnom-penh-to-silk-island-by-tuk-tuk-with", title: "Phnom Penh to Silk Island by Tuk-Tuk with a Local Expert", description: "A tuk-tuk tour to Silk Island with a local expert guide.", price: "From $38", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-to-silk-island-by-tuk-tuk-with-a-local-expert-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want it at sunset with food",
                        content: "This version times the visit for sunset and includes food and drinks, worth it for travelers who want the golden-hour light over the island's sandbanks and river.",
                        tourCard: { slug: "silk-island-sunset-by-tuk-tuk-with-food-and", title: "Silk Island Sunset by Tuk Tuk with Food and Drinks", description: "A sunset tuk-tuk tour to Silk Island with food and drinks.", price: "From $46", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/silk-island-sunset-by-tuk-tuk-with-food-and-drinks-in-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want to explore by bike",
                        content: "This version lets you choose between an e-bike or tuk-tuk to explore the island, worth it for travelers who want a more active, flexible way to cover the flat, nearly traffic-free terrain.",
                        tourCard: { slug: "silk-island-bike-tour-e-bike-or-tuk-tuk", title: "Silk Island Bike Tour / E-Bike or Tuk Tuk", description: "A Silk Island tour with a choice of e-bike or tuk-tuk.", price: "From $46", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/silk-island-bike-tour-e-bike-or-tuk-tuk-in-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Koh Dach is reached by a short ferry upstream from the city, flat and nearly traffic-free, making it a genuinely relaxed half-day escape. In the dry season, sandbanks along the river's edge are worth a stop if your tour allows it."
                    }
                ],
                faqs: [
                    { q: "What is the best Silk Island tour from Phnom Penh?", a: "A private city-and-island combo suits most visitors; add a local expert guide, sunset timing, or a bike option depending on your preference." },
                    { q: "What is Koh Dach Silk Island known for?", a: "Traditional handloom silk weaving, with weavers working under stilted houses in a flat, green, nearly traffic-free landscape." },
                    { q: "How do I get to Silk Island?", a: "By a short ferry crossing upstream from Phnom Penh, usually arranged as part of the tour." }
                ],
            };

        case "best-cooking-class-phnom-penh":
            return {
                title: "Which Is the Best Cooking Class in Phnom Penh?",
                seoTitle: "Best Cooking Class Phnom Penh 2026",
                description: "A countryside hands-on Khmer class, a half-day afternoon version, a market tour with lunch, or a full-day class: an honest comparison of Phnom Penh cooking classes.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-s-hands-on-khmer-cooking-class-in-the-countryside-phnom-penh/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best cooking class is a hands-on Khmer class in the countryside, since it pairs the cooking lesson with a rural setting away from the city, giving genuine context on where ingredients come from.",
                        tourCard: { slug: "phnom-penhs-hands-on-khmer-cooking-class-in-the", title: "Phnom Penh's Hands-On Khmer Cooking Class in the Countryside", description: "A hands-on Khmer cooking class in the countryside near Phnom Penh.", price: "From $46", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-s-hands-on-khmer-cooking-class-in-the-countryside-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want a shorter half-day version",
                        content: "This afternoon version covers the same hands-on class in a shorter half-day format, worth it for travelers who want to fit the class around other sightseeing.",
                        tourCard: { slug: "hands-on-khmer-cooking-classhalf-day-afternoon", title: "Hands-On Khmer Cooking Class (Half-Day Afternoon)", description: "A half-day afternoon hands-on Khmer cooking class.", price: "From $46", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hands-on-khmer-cooking-class-half-day-afternoon/img0/1600.webp" }
                    },
                    {
                        title: "If you want a market tour and lunch",
                        content: "This version adds a market tour before the cooking class, with lunch included, worth it for travelers who want to shop for ingredients before learning to cook with them.",
                        tourCard: { slug: "market-tour-and-khmer-cooking-class-with-lunch", title: "Market Tour and Khmer Cooking Class with Lunch", description: "A market tour combined with a Khmer cooking class and lunch.", price: "From $55", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/market-tour-and-khmer-cooking-class-with-lunch/img0/1600.webp" }
                    },
                    {
                        title: "If you want a full-day experience",
                        content: "This full-day version gives more time for multiple dishes and a fuller experience, worth it for travelers who want to go beyond a quick half-day lesson.",
                        tourCard: { slug: "hands-on-khmer-cooking-class-full-day", title: "Hands-On Khmer Cooking Class (Full-Day)", description: "A full-day hands-on Khmer cooking class.", price: "From $78", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hands-on-khmer-cooking-class-full-day/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "No prior cooking experience is needed; instructors guide you through each dish step by step. You typically eat what you make, so come hungry."
                    }
                ],
                faqs: [
                    { q: "What is the best cooking class in Phnom Penh?", a: "A countryside hands-on Khmer class suits most visitors; add a market tour or go full-day for a fuller experience." },
                    { q: "Do I eat what I cook in a Phnom Penh cooking class?", a: "Yes, most classes end with eating the dishes you made." },
                    { q: "Is prior cooking experience needed?", a: "No, instructors guide beginners through each step of the process." }
                ],
            };

        case "best-mekong-sunset-cruise-phnom-penh":
            return {
                title: "Which Is the Best Mekong Sunset Cruise in Phnom Penh?",
                seoTitle: "Best Mekong Sunset Cruise Phnom Penh 2026",
                description: "A budget cruise with live music, a version with a city night tour, a Silk Islands and Golden Temple combo, or a street art and sunset tour: an honest comparison of Mekong sunset cruises in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mekong-sunset-dinner-cruise-with-live-music/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best Mekong sunset cruise is a dinner cruise with live music, since it covers the classic sunset-on-the-river experience with dinner and entertainment at a very low price.",
                        tourCard: { slug: "mekong-sunset-dinner-cruise-with-live-music", title: "Mekong Sunset Dinner Cruise with Live Music", description: "A sunset dinner cruise on the Mekong with live music.", price: "From $13", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mekong-sunset-dinner-cruise-with-live-music/img0/1600.webp" }
                    },
                    {
                        title: "If you want a city night tour added",
                        content: "This version pairs the sunset cruise with a city-by-night tour, worth it for travelers who want to see Phnom Penh lit up after the cruise rather than ending the evening on the water.",
                        tourCard: { slug: "mekong-sunset-cruise-and-city-by-night-tour", title: "Mekong Sunset Cruise and City by Night Tour", description: "A Mekong sunset cruise combined with a city night tour.", price: "From $42", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mekong-sunset-cruise-and-city-by-night-tour/img0/1600.webp" }
                    },
                    {
                        title: "If you want the Silk Islands and a Golden Temple",
                        content: "This version pairs the river with the Silk Islands and a golden temple visit, worth it for travelers who want more cultural and rural stops alongside the river scenery.",
                        tourCard: { slug: "silk-islands-mekong-river-life-and-golden-temple", title: "Silk Islands, Mekong River Life and Golden Temple", description: "A tour combining the Silk Islands, Mekong river life, and a golden temple.", price: "From $58", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/silk-islands-mekong-river-life-and-golden-temple/img0/1600.webp" }
                    },
                    {
                        title: "If you want street art added",
                        content: "This version pairs the sunset cruise with a look at Phnom Penh's street art scene, worth it for travelers who want a more contemporary, urban-culture angle alongside the river.",
                        tourCard: { slug: "phnom-penh-in-colour-street-art-and-sunset-mekong", title: "Phnom Penh in Colour: Street Art and Sunset Mekong Cruise", description: "A tour combining Phnom Penh's street art with a sunset Mekong cruise.", price: "From $72", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-in-colour-street-art-and-sunset-mekong-cruise/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Book a sunset-timed departure specifically, since the river's golden-hour light is the main draw; check the current sunset time for your travel dates when booking."
                    }
                ],
                faqs: [
                    { q: "What is the best Mekong sunset cruise in Phnom Penh?", a: "A dinner cruise with live music suits most visitors; add a city night tour, Silk Islands, or street art depending on what interests you." },
                    { q: "How long does a Mekong sunset cruise take?", a: "Most run 2-4 hours, including the cruise itself and any paired activities." },
                    { q: "Should I book a specific sunset time?", a: "Yes, since the golden-hour light is the main draw; check the current sunset time for your travel dates." }
                ],
            };

        case "best-royal-palace-tour-phnom-penh":
            return {
                title: "Which Is the Best Royal Palace Tour in Phnom Penh?",
                seoTitle: "Best Royal Palace Tour Phnom Penh 2026",
                description: "A standard combo with the National Museum and Wat Phnom, a version with Silk Islands, an evening tuk-tuk tour, or a Silver Pagoda half-day: an honest comparison of Royal Palace tours in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-museum-wat-phnom-and-central-market-in-phnom-penh/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best Royal Palace tour bundles it with the National Museum, Wat Phnom, and Central Market, since it covers Phnom Penh's core cultural sights efficiently in one booking, a useful counterbalance to the city's many genocide-history-focused tours.",
                        tourCard: { slug: "royal-palace-museum-wat-phnom-and-central-market-i", title: "Royal Palace, Museum, Wat Phnom and Central Market in Phnom Penh", description: "A guided tour of the Royal Palace, National Museum, Wat Phnom, and Central Market.", price: "From $39", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-museum-wat-phnom-and-central-market-in-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want the Silk Islands added",
                        content: "This half-or-full-day version adds the Silk Islands to the city sights, worth it for travelers who want a quieter, more rural stop alongside the palace visit.",
                        tourCard: { slug: "royal-palace-city-and-silk-islands-halffull-day-in", title: "Royal Palace, City and Silk Islands - Half/Full Day", description: "A tour combining the Royal Palace, city sights, and the Silk Islands.", price: "From $45", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-city-and-silk-islands-half-full-day-in-phnom-penh/img0/1600.webp" }
                    },
                    {
                        title: "If you want it in the evening with a tuk-tuk",
                        content: "This version is an evening tour with a tuk-tuk ride, worth it for travelers who want to see the palace grounds lit up after dark rather than during the heat of the day.",
                        tourCard: { slug: "royal-palace-evening-tour-with-tuk-tuk-ride-1790425925572-p84ru1", title: "Royal Palace Evening Tour with Tuk-Tuk Ride", description: "An evening tour of the Royal Palace with a tuk-tuk ride.", price: "From $129", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-evening-tour-with-tuk-tuk-ride/img0/1600.webp" }
                    },
                    {
                        title: "If you want the Silver Pagoda included",
                        content: "This half-day version specifically adds the Silver Pagoda alongside the Royal Palace and Wat Phnom, worth it for travelers who want the pagoda's silver-tiled floor and emerald Buddha statue included.",
                        tourCard: { slug: "half-day-to-royal-palace-silver-pagoda-and-wat", title: "Half Day To Royal Palace, Silver Pagoda, and Wat Phnom Tour", description: "A half-day tour of the Royal Palace, Silver Pagoda, and Wat Phnom.", price: "From $169", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-to-royal-palace-silver-pagoda-and-wat-phnom-tour/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Dress modestly for the Royal Palace grounds, shoulders and knees covered, or you may be denied entry or asked to cover up at the gate."
                    }
                ],
                faqs: [
                    { q: "What is the best Royal Palace tour in Phnom Penh?", a: "A standard combo with the National Museum and Wat Phnom suits most visitors; add the Silk Islands, an evening timing, or the Silver Pagoda depending on your interests." },
                    { q: "Is there a dress code for the Royal Palace?", a: "Yes, shoulders and knees must be covered, or you may be denied entry at the gate." },
                    { q: "What is the Silver Pagoda?", a: "A temple within the Royal Palace grounds known for its silver-tiled floor and an emerald Buddha statue." }
                ],
            };

        case "is-royal-palace-wat-phnom-tour-worth-it-phnom-penh":
            return {
                title: "Is the Royal Palace, Wat Phnom and Central Market Tour Worth It in Phnom Penh?",
                description: "An honest look at the combined Royal Palace, National Museum, Wat Phnom and Central Market tour.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-museum-wat-phnom-and-central-market-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Bundling the Royal Palace, National Museum, Wat Phnom, and Central Market into one guided tour covers Phnom Penh's core non-genocide-history sights efficiently, which matters since most of the city's other big-ticket tours focus on the Killing Fields and S-21.", tourCard: { slug: "royal-palace-museum-wat-phnom-and-central-market-i", title: "Royal Palace, Museum, Wat Phnom and Central Market in Phnom Penh", description: "A guided tour of the Royal Palace, National Museum, Wat Phnom, and Central Market.", price: "From $39", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/royal-palace-museum-wat-phnom-and-central-market-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Dress modestly for the Royal Palace grounds — shoulders and knees covered — or you may be denied entry or asked to cover up at the gate." }
                ],
                faqs: [
                    { q: "Is the Royal Palace and Wat Phnom tour worth it in Phnom Penh?", a: "Yes, it efficiently covers the city's main cultural sights in one guided tour, a useful counterbalance to the city's many genocide-history-focused tours." }
                ],
            };

        case "is-sky-bar-tour-worth-it-phnom-penh":
            return {
                title: "Is the Sky Bar Tour with Live Music Worth It in Phnom Penh?",
                description: "An honest look at Phnom Penh's sky bar tour with live music and drinks.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sky-bar-tour-with-live-music-and-drinks-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A guided sky bar crawl takes the guesswork out of finding Phnom Penh's rooftop bars with good river views and live music, which matters in a city where the best bars aren't always obvious from the street.", tourCard: { slug: "sky-bar-tour-with-live-music-and-drinks-in", title: "Sky Bar Tour with Live Music and Drinks in Phnom Penh", description: "A guided rooftop bar tour with live music and drinks.", price: "From $65", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sky-bar-tour-with-live-music-and-drinks-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Best booked for an evening with no early start the next day — this is a late-night, drinks-focused activity rather than a sightseeing tour." }
                ],
                faqs: [
                    { q: "Is the sky bar tour worth it in Phnom Penh?", a: "Yes, for travelers wanting a guided night out with good rooftop views and live music, without having to find the right bars themselves." }
                ],
            };

        case "is-12-stop-landmarks-tuk-tuk-tour-worth-it-phnom-penh":
            return {
                title: "Is the 12-Stop Landmarks Tuk-Tuk Tour Worth It in Phnom Penh?",
                description: "An honest look at the 12-stop landmarks and city highlights tuk-tuk tour.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/12-stop-landmarks-and-city-highlights-tuk-tuk-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Twelve stops in a single tuk-tuk tour covers a lot of ground quickly, making this a good option for travelers with limited time who want a broad overview rather than lingering at any one site.", tourCard: { slug: "12-stop-landmarks-and-city-highlights-tuk-tuk-tour", title: "12 Stop Landmarks and City Highlights Tuk-Tuk Tour", description: "A 12-stop tuk-tuk tour covering Phnom Penh's main landmarks.", price: "From $38", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/12-stop-landmarks-and-city-highlights-tuk-tuk-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Expect brief photo stops rather than in-depth visits at each of the 12 landmarks — pair it with a dedicated tour for any single site you want to explore properly." }
                ],
                faqs: [
                    { q: "Is the 12-stop landmarks tuk-tuk tour worth it in Phnom Penh?", a: "Yes, for a broad, efficient overview of the city on a tight schedule, though expect brief stops rather than deep visits." }
                ],
            };

        case "is-taprohm-bati-chisor-temple-tour-worth-it-phnom-penh":
            return {
                title: "Is the Taprohm Bati, Chisor Temple and Putkiri Pagoda Tour Worth It from Phnom Penh?",
                description: "An honest look at the rural temple circuit tour to Taprohm Bati, Chisor Temple, and Putkiri Pagoda from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/taprohm-bati-chisor-temple-and-putkiri-pagoda-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This rural temple circuit takes you well outside the capital to pre-Angkorian and hilltop temple sites most Phnom Penh visitors never see, a genuinely different day than the city's Killing Fields and Royal Palace circuits.", tourCard: { slug: "taprohm-bati-chisor-temple-and-putkiri-pagoda-tour", title: "Taprohm Bati, Chisor Temple and Putkiri Pagoda Tour", description: "A rural temple circuit tour to Taprohm Bati, Chisor Temple, and Putkiri Pagoda.", price: "From $77", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/taprohm-bati-chisor-temple-and-putkiri-pagoda-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm the exact itinerary and travel time with your operator before booking — this covers significant distance outside the city." }
                ],
                faqs: [
                    { q: "Is the Taprohm Bati and Chisor Temple tour worth it from Phnom Penh?", a: "Yes, for travelers wanting a genuinely off-the-beaten-path rural temple day outside the capital's usual sightseeing circuit." }
                ],
            };

        case "is-instagram-day-tour-worth-it-phnom-penh":
            return {
                title: "Is the Instagram Day Tour Worth It in Phnom Penh?",
                description: "An honest look at the Instagram Day Tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/instagram-day-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This tour is built specifically around the city's most photogenic spots rather than its historical depth, worth it for travelers prioritizing good photos over a deep dive into Khmer history — pair it with the Killing Fields or Royal Palace circuit on a separate day if you want both.", tourCard: { slug: "instagram-day-tour", title: "Instagram Day Tour", description: "A guided tour of Phnom Penh's most photogenic spots.", price: "From $55", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/instagram-day-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Plan around the light — ask your guide to time the most photogenic stops for golden hour rather than midday." }
                ],
                faqs: [
                    { q: "Is the Instagram Day Tour worth it in Phnom Penh?", a: "Yes, specifically for travelers prioritizing photogenic stops — pair it with a separate historical tour for the fuller picture of the city." }
                ],
            };

        case "is-nightlife-city-tour-worth-it-phnom-penh":
            return {
                title: "Is the Nightlife City Tour Worth It in Phnom Penh?",
                description: "An honest look at the nightlife city tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nightlife-city-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A guided evening out covering a few of the city's bars and nightlife spots, worth it for travelers who want a local's read on where to go rather than guessing their way through the riverfront on their own.", tourCard: { slug: "nightlife-city-tour", title: "Nightlife City Tour", description: "A guided evening tour of Phnom Penh's bars and nightlife spots.", price: "From $77", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nightlife-city-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pace your drinking across the stops — the point is sampling a few different venues and atmospheres, not one long session at the first bar." }
                ],
                faqs: [
                    { q: "Is the nightlife city tour worth it in Phnom Penh?", a: "Yes, for a local's guided read on the city's bars, rather than guessing your way through the riverfront scene alone." }
                ],
            };

        case "is-private-architecture-tour-worth-it-phnom-penh":
            return {
                title: "Is the Private Architecture Tour Worth It in Phnom Penh?",
                description: "An honest look at the private architecture tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-architecture-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Phnom Penh has a genuinely distinctive New Khmer Architecture movement from the 1950s-60s, and this tour focuses specifically on that design history, worth it for travelers interested in architecture beyond the usual temple and palace sightseeing.", tourCard: { slug: "private-architecture-tour", title: "Private Architecture Tour in Phnom Penh", description: "A private tour focused on Phnom Penh's New Khmer Architecture movement.", price: "From $106", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-architecture-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Ask your guide about the New Khmer Architecture movement specifically — it's a genuinely distinctive mid-century design story most city tours skip entirely." }
                ],
                faqs: [
                    { q: "Is the private architecture tour worth it in Phnom Penh?", a: "Yes, for travelers genuinely interested in design history — the city's New Khmer Architecture movement is a story most standard tours skip entirely." }
                ],
            };

        case "is-olympic-stadium-islands-tour-worth-it-phnom-penh":
            return {
                title: "Is the Olympic Stadium and Islands Tour Worth It in Phnom Penh?",
                description: "An honest look at the Olympic Stadium and islands tour in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Phnom Penh's National Olympic Stadium is a landmark piece of New Khmer Architecture, and this tour pairs it with a visit to the Mekong islands, worth it for travelers who want a full day combining the city's mid-century design heritage with its riverine surroundings.", tourCard: { slug: "olympic-stadium-and-islands-tour", title: "Olympic Stadium and Islands Tour in Phnom Penh", description: "A guided tour covering the National Olympic Stadium and the Mekong islands.", price: "From $156", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm which island the tour visits with your operator, since the itinerary can vary between the silk-weaving island and other Mekong islands." }
                ],
                faqs: [
                    { q: "Is the Olympic Stadium and islands tour worth it in Phnom Penh?", a: "Yes, for a full day combining the city's distinctive mid-century stadium architecture with its Mekong island surroundings." }
                ],
            };

        case "is-city-bike-tour-with-snacks-worth-it-phnom-penh":
            return {
                title: "Is the Guided City Bike Tour with Snacks Worth It in Phnom Penh?",
                description: "An honest look at the guided city bike tour with snacks in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This bike tour covers more ground than walking, with local snack stops built in along the way, worth it specifically for travelers wanting an active, budget-friendly way to see the city without the extra cost of the sunset-cruise combo version.", tourCard: { slug: "guided-city-bike-tour-with-snacks-in-phnom-penh", title: "Guided City Bike Tour with Snacks in Phnom Penh", description: "A guided city bike tour with local snack stops in Phnom Penh.", price: "From $59", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come with an appetite for the snack stops, and wear clothing appropriate for cycling in the heat." }
                ],
                faqs: [
                    { q: "Is the city bike tour with snacks worth it in Phnom Penh?", a: "Yes, for an active, budget-friendly way to cover more ground than walking, with real local snack stops included." }
                ],
            };

        case "is-mekong-village-cooking-escape-worth-it-phnom-penh":
            return {
                title: "Is the Mekong Village Cooking Escape and Night Stay Worth It?",
                description: "An honest look at the Mekong village cooking escape with an overnight stay near Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Spending a full day and overnight in a Mekong riverside village cooking with locals gives a genuinely slower, deeper experience than a half-day cooking class in the city, worth it specifically for travelers with an extra day who want real immersion rather than a quick lesson.", tourCard: { slug: "mekong-village-cooking-escape-and-night-stay", title: "Mekong Village Cooking Escape and Night Stay", description: "An overnight cooking escape in a Mekong riverside village near Phnom Penh.", price: "From $77", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pack an overnight bag with essentials, since this includes a stay away from your city hotel." }
                ],
                faqs: [
                    { q: "Is the Mekong village cooking escape worth it?", a: "Yes, specifically for travelers with an extra day who want genuine village immersion rather than a quick half-day cooking class." }
                ],
            };

        case "is-bike-and-boat-tour-worth-it-phnom-penh":
            return {
                title: "Is the Bike and Boat Tour Worth It in Phnom Penh?",
                description: "An honest look at the bike and boat tour, with an e-bike option available, in Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Combining a cycling portion with a boat leg covers both land and water sides of the city's surroundings in one booking, worth it specifically for travelers wanting variety in how they move through the day rather than sticking to one mode of transport.", tourCard: { slug: "bike-and-boat-tour-e-bike-available-in-phnom", title: "Bike and Boat Tour / E-Bike Available in Phnom Penh", description: "A combined bike and boat tour around Phnom Penh, with an e-bike option.", price: "From $85", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Take the e-bike option if you're not confident cycling in heat and traffic — it covers the same route with much less effort." }
                ],
                faqs: [
                    { q: "Is the bike and boat tour worth it in Phnom Penh?", a: "Yes, for travelers wanting genuine variety in how they move through the day, covering both land and water routes in one booking." }
                ],
            };

        case "is-oudong-koh-chen-village-tour-worth-it-phnom-penh":
            return {
                title: "Is the Old City of Oudong and Koh Chen Village Tour Worth It?",
                description: "An honest look at the Old City of Oudong and Koh Chen village tour from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Adding Koh Chen, a village known for traditional silver and copper handicrafts, to the Oudong royal capital stop gives a fuller day than the standalone Oudong tour, worth it specifically for travelers wanting both the historical site and a genuine craft-village visit in one trip.", tourCard: { slug: "old-city-of-oudong-and-koh-chen-village-tour", title: "Old City of Oudong and Koh Chen Village Tour", description: "A combined tour of the Oudong royal capital and Koh Chen craft village.", price: "From $59", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/olympic-stadium-and-islands-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Ask about buying directly from Koh Chen's silversmiths and coppersmiths — it's a good place for an authentic handmade souvenir." }
                ],
                faqs: [
                    { q: "Is the Oudong and Koh Chen village tour worth it?", a: "Yes, specifically for travelers wanting both the historical royal capital site and a genuine craft-village visit in one trip." }
                ],
            };

        case "is-aural-mountain-trek-worth-it-phnom-penh":
            return {
                title: "Is the 3-Day Aural Mountain Trek Worth It from Phnom Penh?",
                description: "An honest look at the 3-day Aural Mountain trek to Cambodia's tallest peak from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-day-aural-mountain-trek-to-cambodia-s-tallest-peak/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Climbing Phnom Aural, Cambodia's tallest peak, gives a genuinely serious multi-day trekking experience that nothing in Phnom Penh itself or the standard temple circuit offers, worth it for fit travelers wanting real wilderness and a summit to show for it.", tourCard: { slug: "3-day-aural-mountain-trek-to-cambodias-tallest-pea", title: "3-Day Aural Mountain Trek to Cambodia's Tallest Peak", description: "A 3-day trek to the summit of Phnom Aural, Cambodia's tallest mountain.", price: "From $637", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-aural-mountain-trek-to-cambodia-s-tallest-peak/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Train for multi-day hiking beforehand, and pack proper camping gear, since this is genuine wilderness trekking with no facilities en route." }
                ],
                faqs: [
                    { q: "Is the Aural Mountain trek worth it from Phnom Penh?", a: "Yes, for fit travelers wanting a genuinely serious wilderness trek to Cambodia's tallest peak, unlike anything else near the capital." }
                ],
            };

        case "is-phnom-tamao-buddha-kiri-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Tamao Wildlife Center and Buddha Kiri Tour Worth It?",
                description: "An honest look at the Phnom Tamao Wildlife Center and Buddha Kiri Cambodia day tour from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-tamao-wildlife-center-and-buddha-kiri-cambodia-day-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Phnom Tamao is a genuine wildlife rescue operation rather than a zoo with a story, and pairing it with the striking Buddha Kiri monastery gives a day combining real conservation and a peaceful, less-visited religious site, worth it for travelers wanting both.", tourCard: { slug: "phnom-tamao-wildlife-center-and-buddha-kiri-cambod", title: "Phnom Tamao Wildlife Center and Buddha Kiri Cambodia Day Tour", description: "A day tour combining the Phnom Tamao wildlife rescue center and Buddha Kiri monastery.", price: "From $389", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-tamao-wildlife-center-and-buddha-kiri-cambodia-day-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm current visiting arrangements for Phnom Tamao with your operator, since access to certain enclosures can change." }
                ],
                faqs: [
                    { q: "Is the Phnom Tamao and Buddha Kiri tour worth it from Phnom Penh?", a: "Yes, for travelers wanting both genuine wildlife rescue conservation and a peaceful, less-visited monastery in one day." }
                ],
            };

        case "is-phum-taing-snay-birdwatching-worth-it-phnom-penh":
            return {
                title: "Is the Phum Taing Snay Birdwatching Day Trip Worth It from Phnom Penh?",
                description: "An honest look at the Phum Taing Snay birdwatching day trip from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-phnom-penh-phum-taing-snay-birdwatching-day-trip/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Phum Taing Snay's wetlands hold a genuine concentration of waterbirds rarely covered by standard Phnom Penh tours, worth it for birdwatchers and wildlife enthusiasts wanting a specialized nature day rather than another temple or market stop.", tourCard: { slug: "from-phnom-penh-phum-taing-snay-birdwatching-day-t", title: "From Phnom Penh: Phum Taing Snay Birdwatching Day Trip", description: "A birdwatching day trip to Phum Taing Snay from Phnom Penh.", price: "From $267", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-phnom-penh-phum-taing-snay-birdwatching-day-trip/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring binoculars and arrive early morning, when bird activity at the wetlands is at its highest." }
                ],
                faqs: [
                    { q: "Is the Phum Taing Snay birdwatching trip worth it from Phnom Penh?", a: "Yes, for birdwatchers and wildlife enthusiasts wanting a specialized nature day rarely covered by standard city tours." }
                ],
            };

        case "is-kirirom-national-park-worth-it-phnom-penh":
            return {
                title: "Is Kirirom National Park Worth It from Phnom Penh?",
                description: "An honest look at the Kirirom National Park day trip with lunch, a cool pine-forest escape from Phnom Penh's heat.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kirirom-national-park-day-trip-with-lunch-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Kirirom's elevation and pine forests give a genuinely cooler, different landscape than Phnom Penh's heat and the flat Mekong delta, worth it for travelers wanting a real change of scenery and climate without a multi-day trip.", tourCard: { slug: "kirirom-national-park-day-trip-with-lunch-in-phnom", title: "Kirirom National Park Day Trip with Lunch in Phnom Penh", description: "A day trip to Kirirom National Park with lunch from Phnom Penh.", price: "From $246", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/kirirom-national-park-day-trip-with-lunch-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a light jacket — Kirirom's elevation genuinely makes it noticeably cooler than Phnom Penh, even during the day." }
                ],
                faqs: [
                    { q: "Is Kirirom National Park worth it from Phnom Penh?", a: "Yes, for a genuinely cooler, pine-forest change of scenery from the city's heat, without needing a multi-day trip." }
                ],
            };

        case "is-koh-rong-samloem-hike-snorkel-worth-it-phnom-penh":
            return {
                title: "Is the Koh Rong Samloem Hike and Snorkel Day Trip Worth It from Phnom Penh?",
                description: "An honest look at the Koh Rong Samloem day trip from Phnom Penh, combining a jungle hike with island snorkeling.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/koh-rong-samloem-day-trip-from-phnom-penh-hike-and-snorkel/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Koh Rong Samloem is genuinely quieter and less developed than its larger neighbor Koh Rong, and combining a jungle hike with snorkeling gives a real mix of land and water activity in one long day trip from the capital.", tourCard: { slug: "koh-rong-samloem-day-trip-from-phnom-penh-hike", title: "Koh Rong Samloem: Day Trip from Phnom Penh - Hike and Snorkel", description: "A day trip to Koh Rong Samloem from Phnom Penh combining a hike and snorkeling.", price: "From $501", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/koh-rong-samloem-day-trip-from-phnom-penh-hike-and-snorkel/img0/1600.webp" } },
                    { title: "Practical Tips", content: "This is a genuinely long day given the travel distance from Phnom Penh — confirm total transit time before booking." }
                ],
                faqs: [
                    { q: "Is the Koh Rong Samloem hike and snorkel trip worth it from Phnom Penh?", a: "Yes, for travelers wanting a genuine mix of jungle hiking and snorkeling on a quieter island, despite the long travel distance." }
                ],
            };

        case "is-kampong-phluk-floating-village-worth-it-phnom-penh":
            return {
                title: "Is the Kampong Phluk Floating Village Experience Worth It from Phnom Penh?",
                description: "An honest look at the Kampong Phluk floating village and local life experience, a Tonle Sap stilt-house community.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kampong-phluk-floating-village-and-local-life-experience/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Kampong Phluk's stilt houses and floating community on the Tonle Sap give genuine insight into a way of life built entirely around the lake's seasonal flooding, worth it for travelers wanting authentic cultural depth beyond temples and markets.", tourCard: { slug: "kampong-phluk-floating-village-and-local-life-expe", title: "Kampong Phluk Floating Village and Local Life Experience", description: "A visit to the Kampong Phluk floating village and local community life on the Tonle Sap.", price: "From $207", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/kampong-phluk-floating-village-and-local-life-experience/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Visit during the wet season for the full stilt-house effect — in the dry season, the water level drops and the scene looks genuinely different." }
                ],
                faqs: [
                    { q: "Is the Kampong Phluk floating village experience worth it from Phnom Penh?", a: "Yes, for travelers wanting genuine cultural depth, seeing a community built entirely around the Tonle Sap's seasonal flooding." }
                ],
            };

        case "is-mekong-big-private-cruise-worth-it-phnom-penh":
            return {
                title: "Is the Mekong River Big Private Cruise Worth It in Phnom Penh?",
                description: "An honest look at the Mekong River big private cruise in Phnom Penh, a larger-scale private boat experience.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mekong-river-by-a-big-private-cruise/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A larger private boat gives genuinely more space and comfort than a small group sunset cruise, worth it specifically for families or groups wanting room to move around while still having the Mekong and riverside skyline views to themselves.", tourCard: { slug: "mekong-river-by-a-big-private-cruise", title: "Mekong River by a Big Private Cruise", description: "A large private cruise on the Mekong River in Phnom Penh.", price: "From $220", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mekong-river-by-a-big-private-cruise/img0/1600.webp" } },
                    { title: "Practical Tips", content: "This suits larger groups or families specifically — a smaller sunset cruise is a better value for couples or solo travelers." }
                ],
                faqs: [
                    { q: "Is the Mekong big private cruise worth it in Phnom Penh?", a: "Yes, for families or larger groups wanting genuinely more space and comfort than a small group sunset cruise." }
                ],
            };

        case "is-cambodia-2day-nature-culture-heritage-worth-it-phnom-penh":
            return {
                title: "Is Cambodia in 2 Days: Nature, Culture and Heritage Worth It?",
                description: "An honest look at the 2-day Cambodia tour covering nature, culture, and heritage from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cambodia-in-2-days-nature-culture-and-heritage/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Covering nature, culture, and heritage sites in a genuinely compact 2-day package gives travelers with limited time a well-rounded taste of Cambodia beyond just the capital's city sights, worth it specifically for short layovers or stopovers.", tourCard: { slug: "cambodia-in-2-days-nature-culture-and-heritage", title: "Cambodia in 2 Days: Nature, Culture and Heritage", description: "A 2-day tour covering nature, culture, and heritage sites in Cambodia.", price: "From $189", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/cambodia-in-2-days-nature-culture-and-heritage/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm the exact sites included before booking, since a 2-day window means real trade-offs on what fits." }
                ],
                faqs: [
                    { q: "Is the Cambodia in 2 Days nature, culture and heritage tour worth it?", a: "Yes, specifically for travelers with limited time wanting a well-rounded taste of the country beyond just the capital." }
                ],
            };

        case "is-koh-dach-silk-island-worth-it-phnom-penh":
            return {
                title: "Is the Koh Dach Silk Island Tour Worth It from Phnom Penh?",
                description: "An honest look at the Koh Dach Silk Island full-day private tour from Phnom Penh.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuine rural, craft-focused escape close to the city — Koh Dach is known for its traditional silk weaving, and this tour lets you watch and learn the craft on a quiet Mekong river island most visitors never reach.",
                    tourCard: { slug: "koh-dach-silk-island-and-phnom-penh-full-day", title: "Koh Dach Silk Island and Phnom Penh Full Day Private Tour", description: "A full-day private tour combining Koh Dach Silk Island with Phnom Penh.", price: "From $376", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Ask to see the actual weaving process in action, since watching artisans at work is the real highlight of the island." }
                ],
                faqs: [
                    { q: "Is the Koh Dach Silk Island tour worth it from Phnom Penh?", a: "Yes, for travelers wanting a quiet, craft-focused rural escape close to the capital." }
                ],
            };

        case "is-kep-scenic-train-pepper-farm-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Penh to Kep Scenic Train and Pepper Farm Tour Worth It?",
                description: "An honest look at the scenic train journey from Phnom Penh to Kep combined with a pepper farm visit.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if the journey itself matters to you as much as the destination — Cambodia's train network is still a relatively novel way to travel for tourists, and pairing the scenic ride to Kep with a stop at a working pepper farm gives both transport novelty and a genuine agricultural stop.",
                    tourCard: { slug: "phnom-penh-to-kep-scenic-train-and-pepper-farm", title: "Phnom Penh to Kep Scenic Train and Pepper Farm", description: "A scenic train journey from Phnom Penh to Kep combined with a pepper farm visit.", price: "From $220", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Confirm the train schedule in advance, since Cambodia's rail network runs limited services rather than frequent departures." }
                ],
                faqs: [
                    { q: "Is the Kep scenic train and pepper farm tour worth it from Phnom Penh?", a: "Yes, for travelers who want a novel train journey combined with a genuine stop at a working pepper farm." }
                ],
            };

        case "is-chisor-mountain-temple-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Penh Temple Tour and Chisor Mountain Worth It?",
                description: "An honest look at the Phnom Penh temple tour that includes Chisor Mountain, with an onward Vietnam transfer option.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a lesser-visited hilltop temple with genuine views — Chisor Mountain's ancient Angkorian-era ruins sit atop a hill overlooking the surrounding countryside, a quieter alternative to Phnom Penh's busier city temples, with the convenience of an onward Vietnam transfer built in.",
                    tourCard: { slug: "phnom-penh-temple-tour-and-chisor-mountain-vietnam", title: "Phnom Penh Temple Tour and Chisor Mountain + Vietnam Transfer", description: "A Phnom Penh temple tour including Chisor Mountain, with an onward Vietnam transfer.", price: "From $519", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Climbing to Chisor Mountain's summit temple involves real stairs, so wear comfortable shoes and bring water." }
                ],
                faqs: [
                    { q: "Is the Chisor Mountain temple tour worth it from Phnom Penh?", a: "Yes, for travelers wanting a quieter hilltop Angkorian-era temple with genuine views, beyond the city's busier temples." }
                ],
            };

        case "is-udong-long-vek-phnom-reap-worth-it-phnom-penh":
            return {
                title: "Is the Udong Hill, Long Vek, and Phnom Reap Day Tour Worth It?",
                description: "An honest look at the day tour combining Udong Hill, Long Vek, and Phnom Reap from Phnom Penh.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for travelers with genuine interest in Cambodia's pre-colonial royal history — Udong, Long Vek, and Phnom Reap were all former Khmer capitals at different points, and covering all three in one day gives a layered history lesson well off the standard tourist circuit.",
                    tourCard: { slug: "udong-hill-long-vek-and-phnom-reap-day-tour", title: "Udong Hill, Long Vek, and Phnom Reap Day Tour", description: "A day tour covering Udong Hill, Long Vek, and Phnom Reap, former Khmer capitals near Phnom Penh.", price: "From $307", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "A guide with strong knowledge of Cambodia's pre-Angkor and post-Angkor royal history adds real depth to this niche itinerary." }
                ],
                faqs: [
                    { q: "Is the Udong, Long Vek, and Phnom Reap tour worth it from Phnom Penh?", a: "Yes, for travelers with genuine interest in Cambodia's former royal capitals, well off the standard tourist circuit." }
                ],
            };

        case "is-kampot-pepper-farm-temple-salt-field-worth-it-phnom-penh":
            return {
                title: "Is the Kampot Day Trip to Pepper Farm, Temple and Salt Field Worth It from Phnom Penh?",
                description: "An honest look at the full-day Kampot trip visiting a pepper farm, temple, and salt field from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kampot-day-trip-to-pepper-farm-temple-and-salt-field/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuine taste of rural Cambodia beyond temples and museums — Kampot's famous pepper farms and salt fields are a real agricultural side of the country, and pairing them with a temple stop and the Kep crab market gives a well-rounded rural day.",
                    tourCard: { slug: "kampot-day-trip-to-pepper-farm-temple-and-salt", title: "Kampot Day Trip to Pepper Farm, Temple and Salt Field", description: "A full-day Kampot trip visiting a pepper farm, temple, and salt field from Phnom Penh.", price: "From $486", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/kampot-day-trip-to-pepper-farm-temple-and-salt-field/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Kampot pepper is genuinely prized internationally, so this is a good day to buy some directly from the farm as a souvenir." }
                ],
                faqs: [
                    { q: "Is the Kampot pepper farm, temple and salt field day trip worth it from Phnom Penh?", a: "Yes, for travelers wanting a genuine taste of rural Cambodian agriculture beyond the usual temple circuit." }
                ],
            };

        case "is-mekong-river-sunset-cruise-city-tour-worth-it-phnom-penh":
            return {
                title: "Are the Phnom Penh City Tours and Mekong River Sunset Cruise Worth It?",
                description: "An honest look at the half-day Phnom Penh city tour paired with a Mekong River sunset cruise.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-city-tours-and-mekong-river-sunset-cruise/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want to pair Phnom Penh's heavier historical sites with a genuinely relaxing close to the day — this combines stops like the National Museum and Choeung Ek with a Mekong River sunset cruise, a calming contrast after the city's more intense history stops.",
                    tourCard: { slug: "phnom-penh-city-tours-and-mekong-river-sunset-crui", title: "Phnom Penh City Tours and Mekong River Sunset Cruise", description: "A half-day Phnom Penh city tour paired with a Mekong River sunset cruise.", price: "From $325", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-city-tours-and-mekong-river-sunset-cruise/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The Choeung Ek stop is emotionally heavy, so having the river cruise afterward genuinely helps as a decompression close to the day." }
                ],
                faqs: [
                    { q: "Is the Phnom Penh city tour and Mekong River sunset cruise worth it?", a: "Yes, for travelers wanting to pair the city's historical sites with a relaxing sunset cruise to close out the day." }
                ],
            };

        case "is-oudong-koh-chen-buddhist-center-worth-it-phnom-penh":
            return {
                title: "Is the Private Tour to Oudong, Koh Chen Island and Buddhist Center Worth It from Phnom Penh?",
                description: "An honest look at the half-day private tour to Oudong, Koh Chen Island, and a Buddhist meditation center from Phnom Penh.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-to-oudong-koh-chen-island-and-buddhist-center/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a quieter, more spiritual half-day outside the city — Oudong's royal stupas, Koh Chen Island's traditional silver and bronze craft village, and a stop at a Buddhist Vipassana meditation center together give a genuinely different side of Cambodia than the main Phnom Penh sights.",
                    tourCard: { slug: "private-tour-to-oudong-koh-chen-island-and-buddhis", title: "Private Tour to Oudong, Koh Chen Island and Buddhist Center", description: "A half-day private tour to Oudong, Koh Chen Island, and a Buddhist meditation center from Phnom Penh.", price: "From $208", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-to-oudong-koh-chen-island-and-buddhist-center/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Dress modestly for the Buddhist center stop, covering shoulders and knees, as you would for any active religious site in Cambodia." }
                ],
                faqs: [
                    { q: "Is the Oudong, Koh Chen Island and Buddhist Center tour worth it from Phnom Penh?", a: "Yes, for travelers wanting a quieter, more spiritual half-day featuring royal stupas, a craft village, and a meditation center." }
                ],
            };

        case "is-sunset-river-boat-dinner-worth-it-phnom-penh":
            return {
                title: "Is the Phnom Penh Sunset River Boat Tour with Dinner Worth It?",
                description: "An honest look at this sunset river boat tour on the Tonle Sap and Mekong rivers, with dinner included on board.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-tour-sunset-river-boat-with-dinner/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Watching the sun go down over the confluence of the Tonle Sap and Mekong rivers while having dinner handled on board turns a simple boat ride into a relaxed evening out, worth it for travelers who want a scenic, low-effort way to end a day of sightseeing.",
                    tourCard: { slug: "phnom-penh-tour-sunset-river-boat-with-dinner", title: "Phnom Penh Tour: Sunset River Boat with Dinner", description: "A sunset river boat tour on the Tonle Sap and Mekong with dinner included.", price: "From $52", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/phnom-penh-tour-sunset-river-boat-with-dinner/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Get there in time to be on the water before the sun actually sets, the light over the rivers is the main reason to book this." }
                ],
                faqs: [
                    { q: "Is the Phnom Penh sunset river boat tour with dinner worth it?", a: "Yes, for travelers who want a relaxed, scenic evening on the water rather than another dry-land sightseeing stop." }
                ],
            };

        case "is-market-tour-khmer-cooking-class-lunch-worth-it-phnom-penh":
            return {
                title: "Is the Market Tour and Khmer Cooking Class with Lunch Worth It?",
                description: "An honest look at this market-to-kitchen cooking class, starting with shopping for ingredients before cooking them into lunch.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/market-tour-and-khmer-cooking-class-with-lunch/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Shopping the market for your own ingredients before cooking gives real insight into how Khmer home cooks actually source their food, not just how to follow a recipe, worth it for travelers who want the full process rather than a kitchen-only cooking class.",
                    tourCard: { slug: "market-tour-and-khmer-cooking-class-with-lunch", title: "Market Tour and Khmer Cooking Class with Lunch", description: "A market tour followed by a Khmer cooking class and lunch in Phnom Penh.", price: "From $55", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/market-tour-and-khmer-cooking-class-with-lunch/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear closed shoes for the market portion, the floors can be wet and crowded between the fresh produce stalls." }
                ],
                faqs: [
                    { q: "Is the market tour and Khmer cooking class with lunch worth it in Phnom Penh?", a: "Yes, for travelers who want the full ingredient-shopping-to-table process rather than a kitchen-only class." }
                ],
            };

        case "is-evening-city-tour-tuk-tuk-dinner-worth-it-phnom-penh":
            return {
                title: "Is the Evening City Tour by Tuk-Tuk with Dinner Worth It in Phnom Penh?",
                description: "An honest look at this evening tuk-tuk tour covering the Post Office and Wat Phnom with dinner included.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/evening-city-tour-by-tuk-tuk-with-1-dinner-in-phnom-penh/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Seeing colonial-era landmarks like the Post Office lit up at night, with Wat Phnom and dinner built into the same ride, gives a genuinely different feel from a daytime sightseeing loop, worth it for travelers who want an easy, low-effort evening out by tuk-tuk.",
                    tourCard: { slug: "evening-city-tour-by-tuk-tuk-with-1-dinner", title: "Evening City Tour by Tuk Tuk with Dinner in Phnom Penh", description: "An evening tuk-tuk city tour covering the Post Office and Wat Phnom with dinner included.", price: "From $51", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/evening-city-tour-by-tuk-tuk-with-1-dinner-in-phnom-penh/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a light jacket for the tuk-tuk ride, evening air moving past an open-sided vehicle feels cooler than it looks." }
                ],
                faqs: [
                    { q: "Is the evening city tour by tuk-tuk with dinner worth it in Phnom Penh?", a: "Yes, for travelers wanting an easy, low-effort evening combining nighttime landmarks with dinner in one booking." }
                ],
            };

        default:
            return null;
    }
}
