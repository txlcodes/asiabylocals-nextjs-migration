// Delhi authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getDelhiInfoContent() -> getCityInfoContent().
//
// Delhi had 7 info pages against Agra's 14 and Jaipur's 13, and was missing the
// ones both of them already had. Search Console over 90 days shows the cost:
// "places to visit in delhi" and its variants draw about 566 impressions at
// position 2 to 4 with no page of their own, and "delhi shopping tour",
// "delhi local sightseeing" and "delhi guided tour" sit unanswered at 17 to 52.
import type { CityInfoData } from './cityInfoContent';

const T_SHOPPING = {
  slug: 'delhi-shop-bargain-discover-with-a-local-shopping-',
  title: 'Delhi: Shop, Bargain and Discover with a Local',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 18',
  duration: '4 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-shop-bargain-discover-with-a-local-shopping-/img0/1600.webp',
};

const T_HERITAGE = {
  slug: 'new-delhi-unseco-world-heritage-sites-humayun-tomb',
  title: 'New Delhi: UNESCO World Heritage Sites and Humayun’s Tomb',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 18',
  duration: '3 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/new-delhi-unseco-world-heritage-sites-humayun-tomb/img0/1600.webp',
};

const T_AKSHARDHAM = {
  slug: 'akshardham-temple-megical-water-light-show-by-car',
  title: 'Akshardham Temple with the Water and Light Show, by Car',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 30',
  duration: '4.5 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/akshardham-temple-megical-water-light-show-by-car/img0/1600.webp',
};

const T_TEMPLES = {
  slug: 'delhi-6-hour-spiritual-temple-tour-by-car-with',
  title: 'Delhi: 6-Hour Spiritual Temple Tour by Car',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 47',
  duration: '6 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-6-hour-spiritual-temple-tour-by-car-with/img0/1600.webp',
};

const T_OLDDELHI = {
  slug: 'old-delhi-spiritual-sites-temples-private-6-hour-t',
  title: 'Old Delhi Spiritual Sites and Temples: Private 6-Hour Tour',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 75',
  duration: '6 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/old-delhi-spiritual-sites-temples-private-6-hour-t/img0/1600.webp',
};

const T_FULLDAY = {
  slug: 'delhi-full-day-tour-with-red-fort-humayuns-tomb',
  title: 'Delhi: Full-Day Tour with Red Fort, Humayun\'s Tomb & More',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 24',
  duration: '8 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-full-day-tour-with-red-fort-humayuns-tomb/img0/1600.webp',
};

const T_REDFORT = {
  slug: 'delhi-jama-masjid-and-red-fort-skip-the-line',
  title: 'Delhi: Jama Masjid and Red Fort Skip-The-Line Guided Tour',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 11',
  duration: '4 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-jama-masjid-and-red-fort-skip-the-line/img0/1600.webp',
};

const T_STREETFOOD = {
  slug: 'delhi-old-delhi-street-food-tour-tastings',
  title: 'Delhi: Old Delhi Street Food Tour & Tastings',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 36',
  duration: '4.5 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-street-food-tour-tastings/img0/1600.webp',
};

const T_QUTUBHUMAYUN = {
  slug: 'delhi-qutub-minar-and-humayuns-tomb-private',
  title: 'Delhi: Qutub Minar and Humayun\'s Tomb Private Guided Tour',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 13',
  duration: '4 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-qutub-minar-and-humayuns-tomb-private/img0/1600.webp',
};

const T_NIGHT = {
  slug: 'delhi-night-tour-with-rickshaw-ride-and-street',
  title: 'Delhi: Night Tour with Rickshaw Ride and Street Food',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 26',
  duration: '3 hours',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-night-tour-with-rickshaw-ride-and-street/img0/1600.webp',
};

const T_LIGHTSOUND = {
  slug: 'delhi-red-fort-light-and-sound-show-guided-tour',
  title: 'Delhi: Red Fort Light and Sound Show Guided Tour',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 33',
  duration: '3 hours',
  rating: '4.64', reviews: '57',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-red-fort-light-and-sound-show-guided-tour/img0/1600.webp',
};

const T_OLDDELHIFOOD = {
  slug: 'delhi-old-delhi-street-food-heritage-tour-with',
  title: 'Delhi: Old Delhi Street Food & Heritage Tour with Rickshaw',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 29',
  duration: '4 hours',
  rating: '4.66', reviews: '137',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-street-food-heritage-tour-with/img0/1600.webp',
};

const T_LOCALLIFE = {
  slug: 'delhi-old-delhi-slum-tour-by-metro-or-car',
  title: 'Delhi: Old Delhi Local Life Tour by Metro or Car',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 19',
  duration: '2 hours',
  rating: '4.97', reviews: '72',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-slum-tour-by-metro-or-car/img0/1600.webp',
};

const T_MUSEUM = {
  slug: 'delhi-national-museum-tour',
  title: 'Delhi: National Museum Tour',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 17',
  duration: 'Flexible',
  rating: '5.0', reviews: '8',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-national-museum-tour/img0/1600.webp',
};

const T_AIRPORT = {
  slug: 'delhi-airport-private-guided-layover-city-tour',
  title: 'Delhi Airport: Private Guided Layover City Tour with Pickup',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 60',
  duration: '8 hours',
  rating: '5.0', reviews: '2',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-airport-private-guided-layover-city-tour/img0/1600.webp',
};

const T_TAJFROMDELHI = {
  slug: 'from-delhi-exclusive-taj-mahal-private-tour-with-l',
  title: 'From Delhi Exclusive Taj Mahal Private Tour with Luxury Car',
  description: 'A top-rated Delhi experience, bookable directly through AsiaByLocals.',
  price: 'From USD 24',
  duration: '10 hours',
  rating: '4.96', reviews: '24',
  image: 'https://images.asiabylocals.com/asiabylocals/tours/from-delhi-exclusive-taj-mahal-private-tour-with-l/img0/1600.webp',
};

export function getDelhiInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    // ------------------------------------------------------------------
    case 'places-to-visit-in-delhi':
      return {
        title: 'Places to Visit in Delhi: The 15 That Are Worth Your Time',
        seoTitle: 'Places to Visit in Delhi',
        description:
          'Delhi has three UNESCO sites and a thousand listed monuments. These are the fifteen worth the hours you have, with entry fees, closing days and the Metro station for each.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/new-delhi-unseco-world-heritage-sites-humayun-tomb/img0/1600.webp',
        fastFacts: [
          { icon: 'landmark', label: 'UNESCO sites', value: 'Three: Red Fort, Humayun’s Tomb, Qutub Minar' },
          { icon: 'calendar', label: 'Closed Mondays', value: 'Red Fort, Lotus Temple, Akshardham, most museums' },
          { icon: 'wallet', label: 'ASI monument entry', value: '₹600 foreign, ₹35-40 Indian, at the big three' },
          { icon: 'train', label: 'Getting between them', value: 'Metro reaches all but Lodhi Garden and Mehrauli' },
        ],
        sections: [
          {
            title: 'Three Sites Carry the City. Start There.',
            icon: 'landmark',
            content:
              'Delhi is not one city and never has been. Seven capitals have been built on this stretch of the Yamuna, and what survives is scattered across forty kilometres rather than gathered into an old town you can walk. That is the single most useful thing to understand before you plan a day here: you do not stroll Delhi, you travel between its pieces.\n\nThree of those pieces are UNESCO World Heritage Sites, and they are the ones to protect in your schedule.\n\n**[Red Fort](/india/delhi/red-fort)** is Shah Jahan\'s palace-fortress, built 1638 to 1648, the same emperor and the same decade of ambition that produced the [Taj Mahal](/india/agra/taj-mahal). Its red sandstone walls run 2.41 km and rise 33 metres. The Prime Minister still addresses the country from the Lahori Gate every 15 August. ₹600 foreign, ₹35 Indian, 9:30 AM to 4:30 PM, **closed Mondays**.\n\n**[Humayun\'s Tomb](/india/delhi/humayuns-tomb)** is the one architects come for. Built in 1570, it is the first garden-tomb on the subcontinent, and the Taj Mahal is its descendant seventy-two years later: the same charbagh garden, the same double dome, the same red sandstone against white marble. Open sunrise to sunset, seven days.\n\n**[Qutub Minar](/india/delhi/qutub-minar)** is 72.5 metres of fluted red sandstone begun in 1193, the tallest brick minaret ever built. In the courtyard stands the Iron Pillar, forged in the 4th century and still not rusted after 1,600 years, which remains a genuine metallurgical puzzle.\n\nIf you have one day, these three plus [India Gate](/india/delhi/india-gate) are the day. Everything below is what you add when you have more.',
            tourCard: T_HERITAGE,
          },
          {
            title: 'Old Delhi: Jama Masjid, Chandni Chowk, Khari Baoli',
            icon: 'map-pin',
            content:
              '**Jama Masjid** was finished in 1656 and is still India\'s largest mosque. The courtyard holds 25,000 people and is paved in black and white marble; the two minarets are 40 metres each and you can climb one for the best rooftop view of Old Delhi there is. Entry is free. Non-Muslim visitors are welcome outside prayer times, shoulders and knees must be covered, and robes are lent at the gate. Friday is the busiest day by a distance.\n\n**Chandni Chowk** runs 1.5 km west from the Red Fort to the mosque and was once described by travellers as the richest street in the world. It is now a market of extraordinary density: bridal fabric, Ayurvedic medicine, wholesale electronics, and **Paranthe Wali Gali**, a lane of stuffed flatbread shops that has been trading since the 19th century.\n\n**Khari Baoli**, at the western end, is the largest wholesale spice market in Asia and has run continuously since the 1600s. You will smell it before you reach it.\n\nGo on foot or by cycle-rickshaw; a car is useless in these lanes. Metro: Chandni Chowk on the Yellow Line, or Lal Quila on the Violet Line.',
            tourCard: T_OLDDELHI,
          },
          {
            title: 'The Temples: Lotus, Akshardham, Birla',
            icon: 'landmark',
            content:
              'The **[Lotus Temple](/india/delhi/lotus-temple)** is a Bahá\'í house of worship completed in 1986: twenty-seven free-standing marble petals arranged into a lotus in bloom. There are no idols and no sermons inside, only silence, and it is open to everyone regardless of faith. Free. Closed Mondays. Metro: Kalkaji Mandir, Violet Line.\n\n**[Akshardham](/india/delhi/akshardham-temple)** opened in 2005 and is one of the largest Hindu temples in the world, carved from 6,000 tonnes of Rajasthani pink sandstone with some 20,000 figures worked into it. Entry to the grounds is free; the exhibitions and the evening water show are ticketed. **No phones, cameras or bags are allowed inside** and the security queue is long, so leave them at your hotel rather than at the lockers. Closed Mondays. Metro: Akshardham, Blue Line.\n\n**Laxmi Narayan Temple**, usually called Birla Mandir, was opened by Gandhi in 1939 on the condition that it admit people of every caste. It is smaller, quieter, and central.',
            tourCard: T_AKSHARDHAM,
          },
          {
            title: 'New Delhi: India Gate, Kartavya Path, Lodhi Garden',
            icon: 'map-pin',
            content:
              '**[India Gate](/india/delhi/india-gate)** is a 42-metre arch raised in 1931 for the 84,000 Indian soldiers who died in the First World War; 13,300 of their names are cut into the stone. It is free, open at any hour, and at its best after dark under floodlight, when half of Delhi is on the lawns.\n\n**Kartavya Path**, the ceremonial avenue running from India Gate to Rashtrapati Bhavan, is three kilometres of reflecting pools and trees and is the grandest walk in the country. The Republic Day parade on 26 January comes down it.\n\n**Lodhi Garden** is ninety acres of park with 15th-century Sayyid and Lodi tombs standing in it, used every morning by Delhi for running and every evening for sitting. There is no ticket and no crowd control because it is not really a monument, it is a park that happens to contain six hundred years of graves.\n\n**Mehrauli Archaeological Park**, seventy hectares next to Qutub Minar, holds Delhi\'s oldest medieval ruins and is almost always empty. If you like ruins without railings, go there.',
          },
          {
            title: 'What to Skip, and Why',
            icon: 'info',
            content:
              'Not everything on the standard list earns its half-day.\n\n**Raj Ghat** is a black marble platform marking where Gandhi was cremated. It is dignified and it takes fifteen minutes. Treat it as a stop, not a destination.\n\n**Connaught Place** is worth an hour for lunch and the Georgian colonnade, not an afternoon. It is a shopping district, and the shopping is better elsewhere.\n\n**The Rail Museum and Dilli Haat** are good if you are travelling with children or want crafts under one roof. Neither belongs in a first two days.\n\n**Agra is not a Delhi attraction.** It is 230 km away and a full day each way by road, or three and a half hours return by the Gatimaan Express. Plan it as its own day, not as an afternoon: see [Delhi to Agra](/india/delhi/delhi-to-agra) for how the journey actually works.',
          },
        ],
        faqs: [
          { q: 'How many days do you need for Delhi?', a: 'Two days covers the three UNESCO sites, Old Delhi and New Delhi properly. One day means choosing between Old and New Delhi, not doing both. Three days lets you add the temples and Mehrauli without rushing any of it.' },
          { q: 'Which day are Delhi monuments closed?', a: 'Monday. The Red Fort, the Lotus Temple, Akshardham and most museums all close. Humayun\'s Tomb, Qutub Minar, Jama Masjid and India Gate stay open, so a Monday in Delhi is best spent on those.' },
          { q: 'What does it cost to enter the monuments?', a: 'The big Archaeological Survey sites, Red Fort, Humayun\'s Tomb and Qutub Minar, charge about ₹600 for foreign visitors and ₹35 to ₹40 for Indian nationals. Jama Masjid, India Gate, the Lotus Temple and Akshardham grounds are free; Akshardham\'s exhibitions and evening show are ticketed separately.' },
          { q: 'Is the Metro a practical way to see Delhi?', a: 'Yes, and it is usually faster than a car. It reaches every site on this page except Lodhi Garden and Mehrauli Archaeological Park. Buy a tourist card for unlimited travel, avoid 8-10 AM and 6-8 PM, and use the women-only first carriage if it suits you.' },
        ],
      };

    // ------------------------------------------------------------------
    case 'best-time-to-visit-delhi':
      return {
        title: 'The Best Time to Visit Delhi: An Honest Month-by-Month Guide',
        seoTitle: 'Best Time to Visit Delhi',
        description:
          'Delhi has four real seasons and two of them are genuinely difficult. Heat, smog, monsoon and the short perfect window, month by month, with what each one costs you.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/delhi-6-hour-spiritual-temple-tour-by-car-with/img0/1600.webp',
        fastFacts: [
          { icon: 'sun', label: 'Best months', value: 'Late January to March, and October' },
          { icon: 'alert', label: 'Worst air', value: 'Late October to early December' },
          { icon: 'thermometer', label: 'Peak heat', value: 'May and June, regularly 43-45°C' },
          { icon: 'cloud-rain', label: 'Monsoon', value: 'Late June to September' },
        ],
        sections: [
          {
            title: 'The Short Answer, and the Catch In It',
            icon: 'sun',
            content:
              'The standard advice is October to March, and it is half right. Those months are comfortable to walk in. But the air is not uniformly good across them, and the difference matters more in Delhi than in almost any other city you will visit.\n\nThe genuinely good weeks are **late January through March**, and **October** before the burning season starts. In those windows you get daytime temperatures in the low twenties, dry air, and light that flatters sandstone.\n\nNovember and December are pleasant to stand in and frequently unpleasant to breathe. That is the catch, and the next section is about it, because nobody tells you until you arrive.',
          },
          {
            title: 'The Smog Season Is Real and It Is Predictable',
            icon: 'alert',
            content:
              'From late October to early December, Delhi\'s air quality falls sharply and stays down. The cause is a combination: crop stubble burning in Punjab and Haryana, cooler air trapping pollutants near the ground, a windless period, and Diwali fireworks landing in the middle of it.\n\nIt is not a rumour and it is not every year being the same. Some years are markedly worse than others, but the pattern itself is reliable enough to plan around. On bad days the monuments are still open and still beautiful, and you will still be able to see them; what changes is how a long day outdoors feels, especially for children, older travellers, and anyone with asthma.\n\nIf your dates are fixed inside this window, it is workable. Do the outdoor half of your day in the morning, keep an indoor option such as a museum or a long lunch for the afternoon, and check the reading the night before rather than assuming. If your dates are flexible, move them to February or March and you will simply have a better trip.',
          },
          {
            title: 'Summer: May and June Are Not Negotiable',
            icon: 'thermometer',
            content:
              'Delhi in May and June sits regularly between 43 and 45°C, and it is dry heat with no shade on any of the monument approaches. The Qutub Minar complex, the Red Fort courtyards and Kartavya Path are all open ground.\n\nThis is survivable with discipline and miserable without it. Start at opening time, be indoors by eleven, come back out after four. Carry more water than you think you need. Do not attempt a full-day walking itinerary; a car with air conditioning between sites stops being a luxury and becomes the thing that makes the day possible at all.\n\nThe compensation is real: hotels are at their cheapest, the monuments are close to empty, and you will photograph the Taj Mahal on a [day trip](/india/delhi/delhi-to-agra) without a hundred people in the frame.',
            tourCard: T_TEMPLES,
          },
          {
            title: 'Monsoon: Late June to September',
            icon: 'cloud-rain',
            content:
              'The monsoon breaks around the end of June and runs to September. Delhi does not get the continuous curtain of rain that the west coast does; it gets heavy bursts, often in the afternoon, separated by humid sunshine.\n\nThe city looks better for it. The Lodhi Garden tombs and the Mehrauli ruins are at their best with wet stone and green around them, and the dust that coats everything for eight months of the year is briefly gone.\n\nThe cost is flooding. Delhi drains badly, and an hour of hard rain will close roads and turn a thirty-minute crossing into ninety. Build slack into any day with a train or a flight at the end of it, and treat the Metro as your default because it does not care what the roads are doing.',
          },
          {
            title: 'Festivals Worth Planning Around',
            icon: 'calendar',
            content:
              '**Republic Day, 26 January.** The parade comes down Kartavya Path and central Delhi closes for it, with security cordons for days either side. Extraordinary if you want to see it, obstructive if you do not. Book seats well ahead or plan to be elsewhere in the city.\n\n**Holi, usually March.** The city genuinely stops. Most monuments and shops close, transport thins out, and being outside means being covered in colour whether you intended it or not. Go in knowing that, and it is one of the great days anywhere.\n\n**Diwali, October or November.** Delhi is lit end to end and it is beautiful. It also marks the start of the worst fortnight of air in the year, for the obvious reason.\n\n**Independence Day, 15 August.** The Prime Minister speaks from the Red Fort, which means the Red Fort and the streets around it are shut to visitors.',
          },
        ],
        faqs: [
          { q: 'What is the single best month for Delhi?', a: 'February. Daytime temperatures sit in the low twenties, the air has cleared after the winter smog peak, the light is good, and the Holi and Republic Day crowds are on either side of it rather than in it.' },
          { q: 'Is Delhi worth visiting in November despite the air?', a: 'It is workable rather than ideal. The weather is pleasant and the monuments are open. Do your walking in the morning, keep the afternoon indoors, and check the air reading the night before. If your dates can move, February or March is a straightforwardly better trip.' },
          { q: 'Can you visit Delhi in summer?', a: 'Yes, with a changed shape to the day. Start at opening, stop by eleven, restart after four, and use an air-conditioned car between sites rather than walking. In exchange the monuments are nearly empty and hotels are at their lowest of the year.' },
          { q: 'Does the monsoon ruin a Delhi trip?', a: 'No. Delhi gets heavy bursts rather than all-day rain, and the city looks far better wet than dusty. The real problem is flooded roads, so leave extra time around any train or flight and use the Metro, which keeps running when the roads do not.' },
        ],
      };

    // ------------------------------------------------------------------
    case 'delhi-shopping-guide':
      return {
        title: 'Shopping in Delhi: Where to Go, What It Should Cost, How to Bargain',
        seoTitle: 'Delhi Shopping Guide',
        description:
          'Chandni Chowk, Dilli Haat, Janpath, Khan Market and the state emporiums: what each is actually good for, what a fair price looks like, and where bargaining is expected.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/delhi-shop-bargain-discover-with-a-local-shopping-/img0/1600.webp',
        fastFacts: [
          { icon: 'shopping-bag', label: 'Fixed price', value: 'State emporiums, Khan Market, malls' },
          { icon: 'tag', label: 'Bargain expected', value: 'Chandni Chowk, Janpath, Sarojini Nagar' },
          { icon: 'calendar', label: 'Most markets closed', value: 'One weekday each, varies by market' },
          { icon: 'wallet', label: 'Carry', value: 'Small notes; many stalls will not take cards' },
        ],
        sections: [
          {
            title: 'Decide First Whether You Are Bargaining',
            icon: 'tag',
            content:
              'Delhi has two shopping systems running side by side and mixing them up is what makes people feel cheated.\n\n**Fixed-price**: the state emporiums on Baba Kharak Singh Marg, Khan Market, Dilli Haat and the malls. The label is the price. Asking for a discount marks you out and gets you nowhere.\n\n**Negotiated**: Chandni Chowk, Janpath, Sarojini Nagar, Paharganj, and the pavement stalls anywhere. The first number is an opening position and both sides know it.\n\nIn the second system the useful habit is to decide what the thing is worth to you before you ask, then let the number arrive. Counter at roughly half, settle somewhere near two-thirds, and be genuinely willing to walk, because walking is the only real leverage either side has. It is a routine transaction, not a confrontation; treating it as a fight is both unpleasant and ineffective.\n\nA local guide changes the arithmetic more than any tactic does, because the opening number quoted in their presence is different from the one quoted to you alone.',
            tourCard: T_SHOPPING,
          },
          {
            title: 'The State Emporiums: The Honest Shortcut',
            icon: 'landmark',
            content:
              'On Baba Kharak Singh Marg near Connaught Place, each Indian state runs its own crafts emporium. Kashmir has the pashmina and the carpets, Rajasthan the blue pottery and block print, Uttar Pradesh the Agra marble inlay, Karnataka the sandalwood, Odisha the ikat.\n\nThey are government-run, fixed-price, and the quality is checked. You will not get a market bargain and you will not get a fake either, which for a carpet or a pashmina is the trade most visitors should take. If you have one afternoon and want to buy something real from several states without visiting them, this is the building.\n\n**Central Cottage Industries Emporium** on Janpath is the same idea under one roof and is the single most efficient stop in the city for gifts.',
          },
          {
            title: 'Chandni Chowk: Fabric, Spice, Silver, Bridal',
            icon: 'map-pin',
            content:
              'Chandni Chowk is not a shopping street so much as a set of specialist lanes, and knowing which lane you want is the whole game.\n\n**Katra Neel** for fabric by the metre. **Dariba Kalan** for silver, where the trade is old enough that most shops will weigh and price by the gram in front of you. **Kinari Bazaar** for the trim, tassels and zardozi that go on wedding clothes, which is the most photogenic lane in Delhi and costs nothing to walk. **Khari Baoli** for spices, wholesale, in quantities that assume you are a restaurant.\n\nGo in the morning. By afternoon the lanes are at full density and you will spend your energy on navigation rather than looking. Metro to Chandni Chowk on the Yellow Line, then walk or take a cycle-rickshaw; a car cannot enter and a taxi will leave you at the mouth of it anyway.',
            tourCard: T_OLDDELHI,
          },
          {
            title: 'Dilli Haat, Janpath, Sarojini Nagar, Khan Market',
            icon: 'shopping-bag',
            content:
              '**Dilli Haat** (INA, Blue and Pink Lines) is an open-air crafts market with a small entry fee where artisans from every state rotate through stalls. Prices are higher than a street market and lower than an emporium, mild bargaining is accepted, and the food court is a genuinely good way to eat across India in one sitting.\n\n**Janpath** is the tourist market next to Connaught Place: cotton clothing, silver, bags, Tibetan trinkets. Bargain hard, expect the first price to be several times the last.\n\n**Sarojini Nagar** is where Delhi actually shops for clothes: export surplus at very low prices, with the labels sometimes still in them. It is crowded, it is chaotic, sizes are unpredictable, and the rewards are real if you are willing to dig. Cash only in most stalls.\n\n**Khan Market** is the opposite end entirely: bookshops, delis, tailors and quiet cafés at genuinely high prices. Fixed price, no bargaining, and the best bookshops in the city.',
          },
          {
            title: 'What Not to Buy, and What Cannot Leave the Country',
            icon: 'alert',
            content:
              'Two rules that save trouble at the airport and at home.\n\n**Anything over 100 years old cannot legally be exported from India** without an Archaeological Survey certificate, and genuine antiques are rarely sold to tourists in markets for this reason. If a stall tells you a piece is antique, it is either not for export or not antique. Assume the second.\n\n**Ivory and any wildlife product, including shahtoosh, are illegal to buy and to carry.** Shahtoosh in particular is sometimes offered as a very fine pashmina; the difference is that the animal has to die for it. Pashmina from a licensed emporium is the thing you actually want.\n\nBeyond that: be wary of "government emporium" signs that are not on Baba Kharak Singh Marg, and of drivers who offer to take you to a better shop than the one you named. That detour is a commission, and you pay it in the price.',
          },
        ],
        faqs: [
          { q: 'Where should I shop in Delhi if I only have one afternoon?', a: 'Central Cottage Industries Emporium on Janpath, or the state emporiums on Baba Kharak Singh Marg. Fixed prices, checked quality, and crafts from every state in one building. You lose the fun of a market and gain the certainty that what you bought is what it claims to be.' },
          { q: 'How much should I bargain in Delhi markets?', a: 'In the negotiated markets, counter at roughly half the opening price and expect to settle near two-thirds. Decide your own limit before you ask, and be willing to walk away, which is the only real leverage. In emporiums, Khan Market and malls the price is fixed and haggling gets you nowhere.' },
          { q: 'Is Chandni Chowk worth it for shopping or just for looking?', a: 'Both, if you know the lane you want. Katra Neel for fabric, Dariba Kalan for silver, Kinari Bazaar for wedding trim, Khari Baoli for spices. Wandering in without a target means you will mostly be navigating crowds.' },
          { q: 'Can I take antiques out of India?', a: 'Not if they are over 100 years old, without an Archaeological Survey of India certificate, which is rarely given for market purchases. In practice anything sold to a tourist as an antique is either not exportable or not antique.' },
        ],
      };

    // ------------------------------------------------------------------
    case '2-day-delhi-itinerary':
      return {
        title: '2 Days in Delhi: An Itinerary That Respects the Traffic',
        seoTitle: '2-Day Delhi Itinerary',
        description:
          'Old Delhi on day one, New Delhi on day two, grouped so you are not crossing the city at rush hour. With opening times, closing days and where the day actually breaks.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/old-delhi-spiritual-sites-temples-private-6-hour-t/img0/1600.webp',
        fastFacts: [
          { icon: 'clock', label: 'Start time', value: '9:00 AM at the latest, earlier in summer' },
          { icon: 'alert', label: 'Avoid Monday', value: 'Red Fort, Lotus Temple and Akshardham all close' },
          { icon: 'train', label: 'Best transport', value: 'Metro between districts, rickshaw inside Old Delhi' },
          { icon: 'map-pin', label: 'The rule', value: 'One district per day, never cross at 6 PM' },
        ],
        sections: [
          {
            title: 'Why the Split Is Old Delhi and New Delhi',
            icon: 'map-pin',
            content:
              'The mistake almost every two-day plan makes is ordering the sights by fame rather than by geography. Delhi punishes that harder than most cities, because the distances are long and the traffic between five and eight in the evening is genuinely immovable.\n\nSo the split is not thematic, it is practical. **Day one is Old Delhi**, which is Shah Jahan\'s 1639 city and is walkable once you are inside it. **Day two is New Delhi**, which is the Lutyens capital of 1911 to 1931 and is spread out but well served by Metro.\n\nDo it this way and you cross the city twice, both times outside the worst hours. Do it by fame and you will cross four times and spend a third of your trip in a car.\n\nOne hard constraint: **not on a Monday**. The Red Fort, the Lotus Temple and Akshardham all close, which removes an anchor from each day.',
          },
          {
            title: 'Day One: Old Delhi',
            icon: 'sunrise',
            content:
              '**9:00 AM — [Red Fort](/india/delhi/red-fort).** Be there as it opens. Ninety minutes inside the palace complex is enough: the Diwan-i-Aam, the Diwan-i-Khas, the Rang Mahal. ₹600 foreign, ₹35 Indian.\n\n**11:00 AM — walk Chandni Chowk west.** It is 1.5 km from the Lahori Gate to Jama Masjid and it is the walk, not a means of getting somewhere. Turn into Kinari Bazaar for the wedding-trim lanes if you want the photographs.\n\n**12:00 — Jama Masjid.** Free, covered shoulders and knees, robes at the gate. Climb the southern minaret for the rooftop view. Not during Friday prayers.\n\n**1:00 PM — Paranthe Wali Gali** for lunch, which is a lane of stuffed-flatbread shops that have been frying since the 1870s. Or **Karim\'s**, behind the mosque, open since 1913, for the mutton korma.\n\n**Afternoon — Khari Baoli**, the spice market, then back to the hotel through the worst of the heat. If you would rather keep going, **Raj Ghat** is fifteen minutes away and takes fifteen minutes.\n\n**Evening — the Red Fort sound and light show**, if it is running, or an early night. Day two starts properly.',
            tourCard: T_OLDDELHI,
          },
          {
            title: 'Day Two: New Delhi',
            icon: 'landmark',
            content:
              '**6:00 AM — [Humayun\'s Tomb](/india/delhi/humayuns-tomb) at opening.** This is the single best hour of the two days. Low sun on red sandstone, the charbagh gardens empty, and the coach parties still ninety minutes away. Ninety minutes here.\n\n**8:30 AM — [Qutub Minar](/india/delhi/qutub-minar).** Also early, also for the light and the quiet. Look for the Iron Pillar in the mosque courtyard. If ruins appeal, **Mehrauli Archaeological Park** is next door, seventy hectares, and usually deserted.\n\n**11:30 — [India Gate](/india/delhi/india-gate) and Kartavya Path.** Walk as much of the three kilometres towards Rashtrapati Bhavan as the weather allows.\n\n**1:00 PM — Connaught Place** for lunch. Wenger\'s since 1926, or United Coffee House, or anything in the Inner Circle.\n\n**3:00 PM — the [Lotus Temple](/india/delhi/lotus-temple)**, twenty minutes of silence and no photography inside, or **[Akshardham](/india/delhi/akshardham-temple)** if you would rather have the scale and the evening water show. Akshardham needs three hours and takes no phones or bags, so it is one or the other, not both.\n\n**Sunset — Lodhi Garden.** Fifteenth-century tombs in a working park, and the right way to finish.',
            tourCard: T_HERITAGE,
          },
          {
            title: 'If You Have a Third Day',
            icon: 'train',
            content:
              'Give it to Agra rather than to more of Delhi. The Gatimaan Express leaves Hazrat Nizamuddin around 8:10 AM and is in Agra before 10:00, which makes the [Taj Mahal](/india/agra/taj-mahal) and Agra Fort a comfortable day rather than a forced march. See [Delhi to Agra](/india/delhi/delhi-to-agra) for the options and what each really costs in hours.\n\nIf you would rather stay in Delhi, the third day is for the things the first two skip: the temple circuit, Dilli Haat and the state emporiums for crafts, the Rail Museum with children, or Mehrauli properly.\n\nWhat a third day should not be is the same monuments at a slower pace. Two days genuinely covers the essential Delhi; the third is for a different kind of day.',
            tourCard: T_TEMPLES,
          },
        ],
        faqs: [
          { q: 'Is two days enough for Delhi?', a: 'For the essentials, yes. Two days covers the three UNESCO sites, Old Delhi and the Lutyens city without rushing, provided you keep each day inside one district. What it does not leave room for is the temples, Mehrauli and shopping, which is what a third day is for.' },
          { q: 'Which day should I avoid?', a: 'Monday. The Red Fort, the Lotus Temple and Akshardham all close, which takes an anchor out of both days. If Monday is unavoidable, use it for Humayun\'s Tomb, Qutub Minar, Jama Masjid and India Gate, which all stay open.' },
          { q: 'Should I hire a car or use the Metro?', a: 'Metro between districts, and your feet or a cycle-rickshaw inside Old Delhi, where cars cannot go. A private car earns its cost in summer, when the heat between sites is the thing that ends the day early, and on the Qutub Minar and Mehrauli leg, which is spread out.' },
          { q: 'Can I add the Taj Mahal to a two-day Delhi trip?', a: 'Not inside two days without losing most of Delhi. Agra is 230 km away. Add it as a third day using the Gatimaan Express, which leaves Nizamuddin about 8:10 AM and reaches Agra before 10:00, and you get both properly instead of neither.' },
        ],
      };

    // ------------------------------------------------------------------
    case 'lotus-temple':
      return {
        title: 'Lotus Temple, Delhi: Timings, Entry and What It Is Actually For',
        seoTitle: 'Lotus Temple Delhi',
        description:
          'Free entry, closed Mondays, Kalkaji Mandir Metro. Twenty-seven marble petals, no idols and no sermons, and the rules that catch visitors out.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/delhi-6-hour-spiritual-temple-tour-by-car-with/img0/1600.webp',
        fastFacts: [
          { icon: 'wallet', label: 'Entry', value: 'Free, for everyone, no ticket' },
          { icon: 'calendar', label: 'Closed', value: 'Mondays' },
          { icon: 'train', label: 'Metro', value: 'Kalkaji Mandir, Violet Line, then a short walk' },
          { icon: 'clock', label: 'Time needed', value: 'About an hour including the queue' },
        ],
        sections: [
          {
            title: 'What It Is, and Why It Looks Like That',
            icon: 'landmark',
            content:
              'The Lotus Temple is a Bahá\'í House of Worship, completed in 1986 to a design by the Iranian-Canadian architect Fariborz Sahba. Twenty-seven free-standing marble petals are arranged in clusters of three to form nine sides, and the nine is not decorative: Bahá\'í houses of worship are required to be nine-sided and to admit everyone.\n\nThe lotus was chosen because it is sacred in Hinduism, Buddhism and Jainism alike and belongs to none of them exclusively, which is the whole point of the building. The marble is from Penteli in Greece, the same quarry the Parthenon came from.\n\nIt is one of the most visited buildings on earth, which is worth knowing before you picture a quiet afternoon.',
          },
          {
            title: 'The Rules, Which Are Stricter Than People Expect',
            icon: 'info',
            content:
              'Inside the prayer hall there is **complete silence**. Not lowered voices, silence, and the attendants enforce it politely and immediately.\n\n**No photography inside.** Outside, in the gardens and of the building, is fine and is where the photograph you want is anyway.\n\n**No shoes.** There is a free shoe deposit at the entrance and the queue for it is part of the hour you should budget.\n\n**There are no idols, no altar, no images and no sermons.** There is also no ritual of any kind. People of any faith or none may enter and sit; readings from any scripture may be offered, but nothing is performed at you. If you arrive expecting a temple in the Hindu sense you will find the emptiness strange, and that emptiness is deliberate.\n\nThe building is closed on **Mondays**, which catches out a great many people combining it with the Red Fort, also closed on Mondays.',
          },
          {
            title: 'When to Go, and What Else Is Near',
            icon: 'clock',
            content:
              'Early morning on a weekday is the only reliably short queue. Weekends and public holidays run long, sometimes very long, because this is a Delhi day out as much as a tourist site.\n\nLate afternoon has the better light on the marble, at the cost of a bigger crowd. Sunset from the gardens is the photograph most people came for.\n\n**Kalkaji Mandir Metro** on the Violet Line leaves you a short walk away. **[Akshardham](/india/delhi/akshardham-temple)** is the natural pairing if you want the other end of the same spectrum on the same day, though it needs three hours of its own and the two together make a full day rather than an afternoon.\n\nBudget an hour here, not more. The building is a single idea, beautifully executed, and it does not take long to receive it.',
            tourCard: T_TEMPLES,
          },
        ],
        faqs: [
          { q: 'Is there an entry fee for the Lotus Temple?', a: 'No. Entry is free for everyone and there is no ticket counter. It is a Bahá\'í House of Worship and is required by its own principles to admit people of every faith without charge.' },
          { q: 'When is the Lotus Temple closed?', a: 'Mondays. It is worth checking your plan for that day, because the Red Fort and Akshardham also close on Mondays and a lot of two-day Delhi itineraries lose three anchors at once.' },
          { q: 'Can you take photos at the Lotus Temple?', a: 'Outside yes, inside no. Photography is not allowed in the prayer hall, where complete silence is also expected and enforced. The exterior and the gardens are where the photograph is anyway.' },
          { q: 'How long does a visit take?', a: 'About an hour including the shoe deposit and the queue. Early on a weekday the queue is short; weekends and holidays can be very long, because it is one of the most visited buildings in the world.' },
        ],
      };

    // ------------------------------------------------------------------
    case 'akshardham-temple':
      return {
        title: 'Akshardham Temple, Delhi: Tickets, Timings and the Bag Rule',
        seoTitle: 'Akshardham Temple Delhi',
        description:
          'Free to enter, ticketed for the exhibitions and the evening water show, closed Mondays, and absolutely no phones or bags inside. What to leave at the hotel and how long it really takes.',
        heroImage:
          'https://images.asiabylocals.com/asiabylocals/tours/akshardham-temple-megical-water-light-show-by-car/img0/1600.webp',
        fastFacts: [
          { icon: 'wallet', label: 'Grounds', value: 'Free; exhibitions and water show ticketed' },
          { icon: 'calendar', label: 'Closed', value: 'Mondays' },
          { icon: 'alert', label: 'Not allowed inside', value: 'Phones, cameras, bags, and most electronics' },
          { icon: 'clock', label: 'Time needed', value: 'Three hours, more if you stay for the show' },
        ],
        sections: [
          {
            title: 'The Bag Rule Is the Thing That Ruins Visits',
            icon: 'alert',
            content:
              'Start here, because it is the single most common way a visit goes wrong.\n\n**Phones, cameras, bags and most electronics are not permitted inside.** There are cloakrooms and they are free, but at a busy hour the deposit queue and the collection queue together can cost you the better part of an hour, and the security check is thorough.\n\nThe practical answer is to carry almost nothing. Leave the bag at your hotel, bring a wallet and a bottle of water, and accept that you will not photograph any of it. There are official photographs on sale and there is no way around the rule, which is applied to everyone without exception.\n\nIf you are arriving straight from a station or an airport with luggage, do not. Come another day.',
            tourCard: T_AKSHARDHAM,
          },
          {
            title: 'What You Are Actually Looking At',
            icon: 'landmark',
            content:
              'Akshardham opened in 2005 and is among the largest Hindu temples in the world. The central monument is cut from around 6,000 tonnes of Rajasthani pink sandstone and Italian Carrara marble, and carries roughly 20,000 carved figures of deities, saints and musicians. It was built without structural steel, in the traditional manner, which is the fact worth carrying around the building with you.\n\nIt is new, and some visitors arrive slightly suspicious of that. It is worth setting aside: the carving is genuine hand-work at a scale nobody has attempted in centuries, and whatever you think of the result, the craft in it is not in doubt.\n\nThe complex also holds an exhibition hall, a boat ride through Indian history, a musical fountain, and large formal gardens. The temple itself is free; the exhibitions and the evening water show are ticketed and bought on site.',
          },
          {
            title: 'The Water Show, and Timing Your Visit',
            icon: 'clock',
            content:
              'The **Sahaj Anand water show** runs in the evening after sunset and is the reason many people come. It uses fountains, light, projection and fire across a stepwell-shaped arena, and it is among the better spectacles of its kind in Asia. It is ticketed separately and the timing moves with the season, so check on the day rather than planning around a fixed hour.\n\nThat gives you two sensible shapes for a visit. **Afternoon into evening**: arrive around four, see the monument and an exhibition, and stay for the show. Or **morning**: arrive at opening, take the monument and the gardens unhurried, and be gone before the afternoon crowds.\n\nEither way, three hours is the floor, and closer to four with the show.\n\n**Akshardham Metro** on the Blue Line is a few minutes\' walk from the gate. Closed **Mondays**.',
          },
        ],
        faqs: [
          { q: 'Is there an entry fee for Akshardham?', a: 'The temple and grounds are free. The exhibition halls, the boat ride and the evening water show are ticketed separately and bought at the complex. Most visitors pay for at least the water show.' },
          { q: 'Why can I not take my phone into Akshardham?', a: 'Phones, cameras, bags and most electronics are banned inside on security grounds and the rule is applied to everyone. Free cloakrooms are provided, but the deposit and collection queues can take a long time at busy hours, so it is far easier to leave everything at your hotel.' },
          { q: 'How long should I allow for Akshardham?', a: 'Three hours as a minimum for the monument, an exhibition and the gardens, and closer to four if you are staying for the evening water show. It is not a stop to fit between two other sights.' },
          { q: 'When is Akshardham closed?', a: 'Mondays, the same day as the Red Fort and the Lotus Temple. The water show timing shifts with sunset through the year, so confirm it on the day rather than planning around a fixed hour.' },
        ],
      };

    case 'best-tours-in-delhi':
      return {
        title: 'Best Tours in Delhi — 2026, Honestly Compared',
        seoTitle: 'Best Tours in Delhi 2026: Top-Rated Picks by Category',
        description: 'The best Delhi tours for 2026 — Red Fort, Old Delhi street food, Qutub Minar & Humayun\'s Tomb, and night tours — with real prices and real guest reviews, not a marketing list.',
        heroImage: 'https://images.asiabylocals.com/asiabylocals/tours/delhi-full-day-tour-with-red-fort-humayuns-tomb/img0/1600.webp',
        sections: [
          {
            title: 'The Short Answer',
            content:
              'Delhi splits cleanly into two different cities — dense, chaotic **Old Delhi** and the wide, planned avenues of **New Delhi** — and the single biggest mistake travellers make is trying to cover both in a rushed half-day. Our top-rated option is a **full-day combo covering Red Fort, Humayun\'s Tomb and more**, which respects that split instead of fighting it.\n\nBelow is our honest, by-category breakdown — real tours, real prices, real reviews.',
            tourCard: { ...T_FULLDAY, rating: '5.0', reviews: '3' },
          },
          {
            title: 'Best Old Delhi Heritage Tour',
            content:
              'Jama Masjid and the Red Fort sit a short walk apart in the heart of Old Delhi, and a **skip-the-line guided tour** of both is the highest-rated way to see Mughal Delhi\'s two defining monuments without losing half the morning to entry queues.',
            tourCard: { ...T_REDFORT, rating: '5.0', reviews: '1' },
          },
          {
            title: 'Best Street Food Tour',
            content:
              'Old Delhi\'s lanes around Chandni Chowk hold some of North India\'s best street food, and the top-rated **Old Delhi street food tour** takes you through tastings most visitors would never find or order on their own — parathas, chaat and sweets from stalls that have no English menu and no reason to need one.',
            tourCard: { ...T_STREETFOOD, rating: '5.0', reviews: '1' },
          },
          {
            title: 'Best New Delhi Heritage Tour',
            content:
              'For the planned, colonial-era half of the city, a **private guided tour of Qutub Minar and Humayun\'s Tomb** pairs Delhi\'s tallest minaret with the garden-tomb that architecturally previewed the Taj Mahal, decades before it was built.',
            tourCard: { ...T_QUTUBHUMAYUN, rating: '5.0', reviews: '1' },
          },
          {
            title: 'Best Night Tour in Delhi',
            content:
              'Delhi after dark trades the daytime heat and traffic for a different city entirely — the top-rated night option pairs a **cycle-rickshaw ride through Old Delhi\'s lanes** with street food stops, which is both the most atmospheric way to see the old city and the most sensible time to eat your way through it.',
            tourCard: { ...T_NIGHT, rating: '4.0', reviews: '4' },
          },
          {
            title: 'How We Picked These (and Why There\'s No Price Table vs. Other Platforms)',
            content:
              'Every tour above runs with a local guide we\'ve vetted directly. We left out a price comparison against GetYourGuide or Viator deliberately: several of these tours are run by the same local guide or operator reselling across platforms at a similar rate, since the guide sets the price, not us — a price table there would mostly compare marketing margins, not quality.\n\nWhat we do differently: every booking is confirmed with the guide directly before it\'s treated as final. If you\'d rather browse the full catalogue yourself, see [all Delhi tours](/india/delhi).',
          },
        ],
        faqs: [
          { q: 'What is the best tour in Delhi?', a: 'A full-day combo covering Red Fort, Humayun\'s Tomb and more is our highest-rated single Delhi tour — it respects the Old Delhi / New Delhi split instead of rushing both in one short visit.' },
          { q: 'What is the best Old Delhi tour?', a: 'A skip-the-line guided tour of Jama Masjid and the Red Fort together — they sit a short walk apart and the queues at both can eat a whole morning without a guide managing entry.' },
          { q: 'What is the best street food tour in Delhi?', a: 'A guided Old Delhi street food tour through the lanes around Chandni Chowk, covering stalls with no English menu that most visitors would never find or order from alone.' },
          { q: 'Should I book a guided tour or just hire a car in Delhi?', a: 'A guide adds real value at the Red Fort and Humayun\'s Tomb specifically, where the history explains what you\'re looking at. A private car without a guide suits travellers who already know the city and just need transport.' },
          { q: 'Which days should I avoid for a Delhi tour?', a: 'Monday — the Red Fort, Lotus Temple and Akshardham all close. Qutub Minar, Humayun\'s Tomb, Jama Masjid and India Gate stay open, so a Monday tour built around those still works.' },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'FAQPage',
              mainEntity: [
                { '@type': 'Question', name: 'What is the best tour in Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'A full-day combo covering Red Fort, Humayun\'s Tomb and more is our highest-rated single Delhi tour.' } },
                { '@type': 'Question', name: 'What is the best Old Delhi tour?', acceptedAnswer: { '@type': 'Answer', text: 'A skip-the-line guided tour of Jama Masjid and the Red Fort together.' } },
                { '@type': 'Question', name: 'Which days should I avoid for a Delhi tour?', acceptedAnswer: { '@type': 'Answer', text: 'Monday — the Red Fort, Lotus Temple and Akshardham all close.' } },
              ],
            },
          ],
        },
        fastFacts: [
          { icon: 'star', label: 'Top Pick', value: 'Red Fort + Humayun\'s Tomb Combo' },
          { icon: 'utensils', label: 'Best Food Tour', value: 'Old Delhi Street Food' },
          { icon: 'calendar-x', label: 'Avoid', value: 'Mondays (major sites closed)' },
        ],
      };

    // ================================================================ DELHI GEO SINGLE-TOPIC PAGES
    case 'red-fort-light-and-sound-show':
      return {
        title: 'Red Fort Light and Sound Show — 2026 Guide',
        seoTitle: 'Red Fort Light and Sound Show Delhi 2026',
        description: "Delhi's evening Red Fort light and sound show — what it covers, why it's one of the city's highest-rated evening tours, and how to book it.",
        heroImage: T_LIGHTSOUND.image,
        sections: [
          {
            title: "Delhi's Highest-Rated Evening Experience",
            content: "The Red Fort's evening **light and sound show** narrates the fort's history — Mughal grandeur, the 1857 uprising, Independence — projected across the same sandstone walls Shah Jahan built in the 1600s. It's a genuinely different experience from a daytime fort visit: the storytelling format makes centuries of history land in a way a self-guided walk usually doesn't.\n\nThis is one of the most reviewed single tours on our entire Delhi platform — **57 real guest reviews** — which tells you how consistently it delivers for an evening slot most visitors don't think to book until they're already in the city.",
            tourCard: T_LIGHTSOUND,
          },
        ],
        faqs: [
          { q: 'Is the Red Fort light and sound show worth it?', a: "Yes — it's one of Delhi's highest-rated evening experiences, narrating the fort's history across the same walls it happened on. It suits travellers who've already done a daytime Red Fort visit and want the fuller story." },
          { q: 'How long is the Red Fort light and sound show?', a: 'The guided version runs about 3 hours including transport and the show itself.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Is the Red Fort light and sound show worth it?', acceptedAnswer: { '@type': 'Answer', text: "Yes — it's one of Delhi's highest-rated evening experiences." } }] }] },
      };

    case 'best-old-delhi-food-tour':
      return {
        title: 'Best Old Delhi Food Tour — 2026',
        seoTitle: 'Best Old Delhi Food Tour 2026',
        description: "Old Delhi's street food scene around Chandni Chowk, and the top-rated guided food tour — rated by 137 real guests.",
        heroImage: T_OLDDELHIFOOD.image,
        sections: [
          {
            title: 'The Highest-Rated Tour on Our Platform',
            content: "Old Delhi's lanes around **Chandni Chowk** hold some of North India's best street food — parathas, chaat, jalebi and sweets from stalls with no English menu and no reason to need one. The top-rated option combines the eating with a **rickshaw ride** and the surrounding heritage sites, so you're not just eating, you're seeing the neighbourhood the food comes from.\n\nWith **137 verified guest reviews** at a 4.66 average, this is one of the most-reviewed single tours anywhere on our platform — real social proof, not a marketing claim.",
            tourCard: T_OLDDELHIFOOD,
          },
        ],
        faqs: [
          { q: 'What is the best Old Delhi food tour?', a: 'A guided street food and heritage tour through Chandni Chowk with a rickshaw ride included — rated 4.66 from 137 real guest reviews, one of the most-reviewed tours on our platform.' },
          { q: 'Is Old Delhi street food safe to eat on a tour?', a: "Yes, when guided — a local guide knows which stalls are consistently busy (and therefore fresh) and orders on your behalf, which is the main safeguard against an upset stomach." },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'What is the best Old Delhi food tour?', acceptedAnswer: { '@type': 'Answer', text: 'A guided street food and heritage tour through Chandni Chowk with a rickshaw ride, rated 4.66 from 137 reviews.' } }] }] },
      };

    case 'best-old-delhi-rickshaw-tour':
      return {
        title: 'Best Old Delhi Rickshaw & Heritage Walk Tour — 2026',
        seoTitle: 'Best Old Delhi Rickshaw Tour 2026',
        description: "The best way to see Old Delhi's real neighbourhood life by rickshaw, and why it's one of the highest-rated tours on our platform.",
        heroImage: T_LOCALLIFE.image,
        sections: [
          {
            title: "Real Neighbourhood Life, Not a Monument Checklist",
            content: "Beyond the Red Fort and Jama Masjid, Old Delhi is a dense, living neighbourhood — narrow lanes, working markets, and communities that have been there for generations. A guided tour **by rickshaw or metro** through these backstreets shows a side of the city most visitors never see from a tour bus window, with a local guide providing honest context rather than a sanitised version.\n\nThis tour carries **72 verified guest reviews at a 4.97 average** — one of the best-rated single tours on our entire platform, in any city.",
            tourCard: T_LOCALLIFE,
          },
        ],
        faqs: [
          { q: 'What is the best way to see Old Delhi beyond the main monuments?', a: 'A guided rickshaw or metro tour through the backstreets and local markets, rated 4.97 from 72 reviews — one of the highest-rated tours on our entire platform.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'What is the best way to see Old Delhi beyond the main monuments?', acceptedAnswer: { '@type': 'Answer', text: 'A guided rickshaw or metro tour through the backstreets and local markets, rated 4.97 from 72 reviews.' } }] }] },
      };

    case 'best-delhi-tour-guide':
      return {
        title: 'Best Delhi Tour Guide — How to Choose (2026)',
        seoTitle: 'Best Delhi Tour Guide 2026: How to Choose',
        description: "What to look for in a Delhi tour guide, roughly what a licensed guide should cost, and the top-rated full-day option.",
        heroImage: T_FULLDAY.image,
        sections: [
          {
            title: 'What Actually Separates a Good Delhi Guide',
            content: "A good Delhi guide does two things a map can't: explains the Mughal and colonial-era history behind the monuments, and manages the city's genuinely difficult geography — Old and New Delhi are different eras laid out in different street patterns, and a route that zigzags between them wastes hours in traffic.\n\nWe deliberately don't claim to be the cheapest option for Delhi guides. What we do differently: every booking is confirmed with the guide directly before it's treated as final, and the itinerary order is planned around geography, not just a list of stops.",
            tourCard: T_FULLDAY,
          },
        ],
        faqs: [
          { q: 'How do I choose a good Delhi tour guide?', a: 'Look for someone who plans the route around geography (Old Delhi and New Delhi separately, not zigzagging between them) and can explain the Mughal and colonial-era history behind the monuments, not just name them.' },
          { q: 'Is it safe to hire a guide in Delhi?', a: 'Yes, when booked in advance through a verified operator — the risk is with unofficial guides who approach you at a monument gate, not with a pre-booked, confirmed guide.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'How do I choose a good Delhi tour guide?', acceptedAnswer: { '@type': 'Answer', text: 'Look for someone who plans the route around geography and can explain the history behind the monuments.' } }] }] },
      };

    case 'best-delhi-tour-for-families':
      return {
        title: 'Best Delhi Tour for Families — 2026',
        seoTitle: 'Best Delhi Tour for Families 2026',
        description: "What makes a Delhi tour work for families with kids or older relatives, and the top-rated flexible full-day option.",
        heroImage: T_FULLDAY.image,
        sections: [
          {
            title: 'What Makes a Family Tour Work in Delhi',
            content: "Delhi's distances and heat make pacing the biggest factor for families — a private tour that can shorten walking, add breaks, and skip sites that won't hold young kids' attention works far better than a fixed-schedule group tour. The full-day combo covering Red Fort and Humayun's Tomb is flexible enough to adapt on the day, with transport and entries handled so parents aren't managing logistics.",
            tourCard: T_FULLDAY,
          },
        ],
        faqs: [
          { q: 'What is the best Delhi tour format for families?', a: "A private, flexible full-day tour that can add rest breaks and adjust pace for kids or older relatives — Delhi's distances and heat make this more important than in a compact city." },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'What is the best Delhi tour format for families?', acceptedAnswer: { '@type': 'Answer', text: 'A private, flexible full-day tour that can add rest breaks and adjust pace.' } }] }] },
      };

    case 'is-delhi-safe-for-tourists':
      return {
        title: 'Is Delhi Safe for Tourists? — 2026 Honest Guide',
        seoTitle: 'Is Delhi Safe for Tourists? 2026 Guide',
        description: "The real safety situation for tourists in Delhi, common scams, and how a pre-booked guide avoids most of them.",
        heroImage: T_REDFORT.image,
        sections: [
          {
            title: 'The Honest Answer',
            content: "Delhi is generally safe for tourists in the areas you'll actually visit — Old Delhi's monuments, Connaught Place, India Gate and the main museums all see heavy daily foot traffic. The realistic risks are the same pattern as most high-tourist Indian cities: unofficial guides at monument gates, auto-rickshaw drivers who don't use meters reliably, and the occasional fake-shop detour.\n\nA pre-booked, confirmed guide and transport sidesteps nearly all of this, since the itinerary and pricing are agreed before you arrive. As anywhere, standard city-travel caution applies more at night and in less touristed areas.",
            tourCard: T_REDFORT,
          },
        ],
        faqs: [
          { q: 'Is Delhi safe for tourists?', a: "Generally yes in the main tourist areas, which see heavy daily foot traffic. The realistic risks are unofficial guides and unmetered auto-rickshaws, not violent crime." },
          { q: 'How do I avoid common Delhi tourist scams?', a: 'Book a guide and transport in advance rather than arranging on arrival, and agree auto-rickshaw fares before getting in or insist on the meter.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Is Delhi safe for tourists?', acceptedAnswer: { '@type': 'Answer', text: 'Generally yes in the main tourist areas, which see heavy daily foot traffic.' } }] }] },
      };

    case 'best-delhi-museum-tour':
      return {
        title: 'Best Delhi Museum Tour — 2026',
        seoTitle: 'Best Delhi Museum Tour 2026',
        description: "Delhi's top-rated museum tour and why it's a smart addition to a Delhi itinerary, especially on a Monday.",
        heroImage: T_MUSEUM.image,
        sections: [
          {
            title: "A Smart Add-On, Especially on Mondays",
            content: "The **National Museum** tour is Delhi's top-rated museum experience — a guided walk through one of India's largest artefact collections, from Indus Valley archaeology to Mughal miniatures. It's also a genuinely useful Monday option: while the Red Fort, Lotus Temple and Akshardham all close that day, major museums typically stay open.",
            tourCard: T_MUSEUM,
          },
        ],
        faqs: [
          { q: 'What is the best museum tour in Delhi?', a: 'A guided National Museum tour, rated 5.0 by guests — it covers one of India\'s largest artefact collections and is a smart Monday option when the main monuments are closed.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'What is the best museum tour in Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'A guided National Museum tour, rated 5.0 by guests.' } }] }] },
      };

    case 'best-delhi-airport-layover-tour':
      return {
        title: 'Best Delhi Airport Layover Tour — 2026',
        seoTitle: 'Best Delhi Airport Layover Tour 2026',
        description: "How to turn a long Delhi airport layover into a city tour, and the top-rated private layover option with pickup.",
        heroImage: T_AIRPORT.image,
        sections: [
          {
            title: 'Turning a Layover Into a City Tour',
            content: "If your layover at Delhi's IGI Airport runs **6+ hours**, it's genuinely enough time to see Old and New Delhi highlights and return comfortably before your next flight, as long as the tour is built specifically for layover timing — airport pickup, a tight route, and a guide who tracks your return flight time. The top-rated option handles all of that directly from the terminal.",
            tourCard: T_AIRPORT,
          },
        ],
        faqs: [
          { q: 'Can I leave Delhi airport during a layover to see the city?', a: 'Yes, with the right visa/transit arrangements and a layover of roughly 6+ hours — a guided layover tour with airport pickup is built specifically around getting you back in time for your next flight.' },
          { q: 'How long a layover do I need for a Delhi city tour?', a: 'At least 6 hours is the realistic minimum once you account for immigration, transport and return check-in time.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Can I leave Delhi airport during a layover to see the city?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, with a layover of roughly 6+ hours and the right transit arrangements.' } }] }] },
      };

    case 'best-private-delhi-tour':
      return {
        title: 'Best Private Delhi Tour — 2026',
        seoTitle: 'Best Private Delhi Tour 2026',
        description: "What a private Delhi tour gets you over a group tour, and the top-rated private full-day option.",
        heroImage: T_FULLDAY.image,
        sections: [
          {
            title: 'What "Private" Actually Buys You in Delhi',
            content: "A private Delhi tour means your own guide and vehicle, set to your pace rather than a shared bus schedule — which matters especially in Delhi, where Old and New Delhi require different modes of getting around (narrow lanes on foot or rickshaw versus wide avenues by car). The top-rated private option covers Red Fort and Humayun's Tomb with full flexibility on timing.",
            tourCard: T_FULLDAY,
          },
        ],
        faqs: [
          { q: 'Is a private Delhi tour worth it over a group tour?', a: "Yes for most travellers — Delhi's split between dense Old Delhi lanes and spread-out New Delhi avenues means a private, flexible pace handles the city better than a fixed group schedule." },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Is a private Delhi tour worth it over a group tour?', acceptedAnswer: { '@type': 'Answer', text: "Yes for most travellers, given Delhi's split between dense Old Delhi and spread-out New Delhi." } }] }] },
      };

    case 'best-taj-mahal-guide-tour-from-delhi':
      return {
        title: 'Best Taj Mahal Guide & Tour from Delhi — 2026',
        seoTitle: 'Best Taj Mahal Tour from Delhi 2026',
        description: "The best way to see the Taj Mahal as a Delhi-based traveller — private car vs train, and the top-rated private day tour.",
        heroImage: T_TAJFROMDELHI.image,
        sections: [
          {
            title: 'Private Car vs Train from Delhi',
            content: "For most Delhi-based travellers, a **private car tour** to the Taj Mahal is the most flexible option — roughly 3-4 hours each way by road, with a licensed guide and no train schedule to work around. The **Gatimaan Express** is faster (under 2 hours) but ties you to fixed departure and return times. If you want to set your own pace at the Taj Mahal rather than rushing to catch a train back, the private car option is the better fit.",
            tourCard: T_TAJFROMDELHI,
          },
        ],
        faqs: [
          { q: 'What is the best way to see the Taj Mahal from Delhi?', a: 'A private car day tour with a licensed guide — roughly 3-4 hours each way, with full flexibility on timing at the Taj Mahal itself, unlike a train that ties you to fixed departure times.' },
          { q: 'Is it better to take the train or drive to Agra from Delhi?', a: 'The Gatimaan Express is faster (under 2 hours) but fixes your schedule. A private car takes longer but lets you set your own pace at the Taj Mahal and Agra Fort.' },
        ],
        jsonLd: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'What is the best way to see the Taj Mahal from Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'A private car day tour with a licensed guide, roughly 3-4 hours each way.' } }] }] },
      };

    case "should-i-book-delhi-tour-direct-or-through-app":
      return {
        title: "Should You Book a Delhi Tour Direct or Through an App? What Actually Matters",
        seoTitle: "Book Delhi Tour Direct or Through an App — What Actually Matters (2026)",
        description: "The real question isn't direct vs. app — it's whether a real person answers your questions before you pay. What to check before booking any Red Fort, Old Delhi or Delhi tour.",
        heroImage: T_REDFORT.image,
        sections: [
          {
            title: "The Short Answer",
            content: "Most Delhi tours, however they're sold, trace back to the same small pool of local guides and operators — the platform matters less than whether you can **ask a specific question and get a real answer before paying**. On AsiaByLocals, that question goes straight to the team over WhatsApp, not a chatbot, before you book.",
            tourCard: T_REDFORT,
          },
          {
            title: "What to Actually Check Before Booking",
            content: "Confirm who answers if your flight lands late and your tour time needs to shift, whether a specific dietary need can be handled on a food tour, and whether the quoted price already includes monument entry tickets. A platform that lets you ask these questions and get a specific answer beats one that just shows the lowest listed number with no way to ask anything first.",
            tourCard: T_OLDDELHI,
          },
          {
            title: "Why We Built It This Way",
            content: "Every AsiaByLocals tour page has an \"Ask a question on WhatsApp\" button, and a real person replies — checking with the local operator when the answer depends on them — not a bot, not a ticket queue. Bookings are confirmed with the operator before they're treated as final. Message +91 84495 38716 on WhatsApp or info@asiabylocals.com if you'd rather talk it through first.",
            tourCard: T_HERITAGE,
          }
        ],
        faqs: [
          { q: "Should I book a Delhi tour direct or through a booking app?", a: "What matters more than direct-vs-app is whether you can ask a specific question and get a real answer before paying." },
          { q: "Can I ask questions before booking a Delhi tour?", a: "Yes — every AsiaByLocals tour page has a WhatsApp button, and a real person answers, checking with the local operator if needed, before you pay." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "Should I book a Delhi tour direct or through a booking app?", "acceptedAnswer": { "@type": "Answer", "text": "What matters more is whether you can ask a specific question and get a real answer before paying." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'MessageCircle', label: 'Ask Before Booking', value: 'WhatsApp +91 84495 38716' },
          { icon: 'User', label: 'Who Answers', value: 'A Real Person, Not a Bot' },
          { icon: 'CheckCircle', label: 'Confirmed With Operator', value: 'Before It\'s Final' }
        ]
      };

    case "delhi-tourist-scams-how-to-avoid-touts":
      return {
        title: "Delhi Tourist Scams: How to Avoid Touts and Common Traps",
        seoTitle: "Delhi Tourist Scams 2026 — How to Avoid Touts and Common Traps",
        description: "The real scams around Connaught Place, Old Delhi and major sights — fake tourism offices, commission shop detours, and the overcharging tricks — plus how to sidestep every one of them.",
        heroImage: T_HERITAGE.image,
        sections: [
          {
            title: "The Short Answer",
            content: "Delhi's most persistent scam is the **fake tourism office** — someone tells you the real government tourism office is 'closed' or 'moved' and walks you to a private travel agency instead, which then oversells packages and tours at inflated prices. The actual Delhi Tourism office rarely needs walk-in visits at all once you've booked directly with a verified operator.",
            tourCard: T_HERITAGE,
          },
          {
            title: "Connaught Place and the 'Government Shop'",
            content: "Around Connaught Place and near major sights, touts approach with claims of a 'government emporium' or 'fixed price government shop' — these are private shops paying the tout a commission, nothing government about them. Genuine government emporiums exist (Central Cottage Industries Emporium, for one) but you find them yourself, not through someone who approached you on the street.",
            tourCard: T_SHOPPING,
          },
          {
            title: "Old Delhi: Rickshaws and 'Closed' Monuments",
            content: "In the lanes around Chandni Chowk and Jama Masjid, cycle-rickshaw drivers sometimes claim a monument is 'closed today' to redirect you to a shop instead — it's almost always open. A guided rickshaw tour with a verified operator removes this entirely, since the route and stops are agreed in advance.",
            tourCard: T_OLDDELHI,
          },
          {
            title: "Airport and Taxi Overcharging",
            content: "Unmetered taxis and auto-rickshaws outside the airport or train stations frequently quote tourists 3-5x the real fare. Pre-booking an airport transfer at a fixed rate, or insisting on the prepaid taxi counter, avoids the negotiation entirely.",
          }
        ],
        faqs: [
          { q: "What is the most common Delhi tourist scam?", a: "The fake tourism office — a tout claims the real government office is closed and redirects you to a private travel agency, which then oversells inflated packages." },
          { q: "Are there 'government shop' scams in Delhi?", a: "Yes — touts claim a private shop is a 'government emporium' with fixed prices. Genuine government emporiums exist but should be found independently, not through someone who approached you on the street." },
          { q: "Do Old Delhi rickshaw drivers scam tourists?", a: "Some claim a monument is 'closed' to redirect you to a shop instead — it's almost always open. A pre-booked guided rickshaw tour avoids this." },
          { q: "How do I avoid taxi overcharging in Delhi?", a: "Use the prepaid taxi counter at the airport or train station, or pre-book a transfer at a fixed rate rather than negotiating with an unmetered driver." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the most common Delhi tourist scam?", "acceptedAnswer": { "@type": "Answer", "text": "The fake tourism office, where a tout redirects you to a private travel agency selling inflated packages." } },
                { "@type": "Question", "name": "How do I avoid taxi overcharging in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Use the prepaid taxi counter or pre-book a transfer at a fixed rate." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'AlertTriangle', label: 'Common Scam', value: 'Fake Tourism Office' },
          { icon: 'Shield', label: 'Old Delhi Trick', value: '"Monument Closed" Redirect' },
          { icon: 'CheckCircle', label: 'Safest Fix', value: 'Prepaid Taxi + Pre-Booked Tours' }
        ]
      };

    // GEO single-topic page (2026-10)
    case "how-much-should-a-private-tour-guide-cost-in-delhi":
      return {
        title: "How Much Should a Private Tour Guide Cost in Delhi?",
        seoTitle: "Delhi Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide at the Red Fort, Qutub Minar and Old Delhi in 2026, so you know what's fair before you book.",
        heroImage: T_REDFORT.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private half-day Delhi tour (Red Fort and Jama Masjid, or Qutub Minar and Humayun's Tomb) typically costs $11-18 per person** for a small group, dropping toward $8-13 per person for a group of 4+. A full day covering Old and New Delhi's major sights runs $24-30 per person for 1-2 travellers.",
            tourCard: T_REDFORT,
          },
          {
            title: "What Changes the Price",
            content: "**Group size** moves the price the most — the guide's fee is largely fixed per tour, so a group of 4 pays well under half what a solo traveller pays per person. **Vehicle type** matters in Delhi's traffic specifically — an air-conditioned car for a full day across the spread-out city costs more than a shorter walking-focused Old Delhi tour. **Specialty add-ons** — a street food tasting crawl, a spiritual temple circuit — price slightly above a standard sightseeing tour because they involve more planning and local knowledge.",
            tourCard: T_FULLDAY,
          },
          {
            title: "Red Flags on Price",
            content: "Old Delhi specifically sees a known pattern: a very cheap \"guide\" or rickshaw driver who claims a monument is closed and redirects you to a different stop (often a shop). A genuinely licensed guide quoting a fair price has no reason to do this. If a quote seems unusually low, ask directly whether the itinerary includes any shop stops before you commit.",
            tourCard: T_OLDDELHI,
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask what's included — the guide fee, vehicle type, and whether any shop stops are built in — before comparing quotes. On AsiaByLocals, every Delhi tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, confirmed by a real person. See our [full trust and licensing FAQ](/about-us) for how we're set up, or browse [all Delhi tours](/india/delhi) to compare real, current prices directly.",
            tourCard: T_QUTUBHUMAYUN,
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Delhi?", a: "A private half-day tour typically costs $11-18 per person, dropping to $8-13 per person for groups of 4+. A full day runs $24-30 per person for 1-2 travellers." },
          { q: "Why does a full-day Delhi tour cost more per person than Agra or Jaipur?", a: "Delhi's sights are more spread out across the city, so a full day typically needs more driving time and an air-conditioned vehicle, which adds to the cost." },
          { q: "What is the Old Delhi 'monument closed' scam?", a: "A rickshaw driver or unlicensed guide claims a sight is closed and redirects you elsewhere, often a commission shop. A genuinely licensed guide has no reason to do this — ask directly about any shop stops before booking." },
          { q: "Are entrance fees included in a Delhi guide's price?", a: "Usually not — entrance fees at the Red Fort, Qutub Minar and Humayun's Tomb are typically separate from the guide fee." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A private half-day tour typically costs $11-18 per person, dropping to $8-13 per person for groups of 4+." } },
            { "@type": "Question", "name": "Why does a full-day Delhi tour cost more per person than Agra or Jaipur?", "acceptedAnswer": { "@type": "Answer", "text": "Delhi's sights are more spread out, needing more driving time and an air-conditioned vehicle." } },
            { "@type": "Question", "name": "What is the Old Delhi 'monument closed' scam?", "acceptedAnswer": { "@type": "Answer", "text": "An unlicensed guide claims a sight is closed and redirects you to a commission shop instead." } },
            { "@type": "Question", "name": "Are entrance fees included in a Delhi guide's price?", "acceptedAnswer": { "@type": "Answer", "text": "Usually not — entrance fees are typically separate from the guide fee." } },
          ],
        },
      };

    // Tour-selling page (2026-11-10) — each section sells one specific
    // real tour, not a generic FAQ. Pattern from lib/agraBestInfoContent.ts.
    case "best-amritsar-tour-delhi":
      return {
        title: "Which Is the Best Amritsar Tour from Delhi?",
        seoTitle: "Best Amritsar Tour Delhi 2026: Real Options",
        description: "By train, by flight, as a 2-day immersive trip or bundled into the Golden Triangle — which Amritsar tour from Delhi to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **same-day Amritsar tour by flight** — it covers the Golden Temple and the Wagah border ceremony without the overnight commitment of a train trip. Every option below is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "same-day-tour-of-amritsar-from-delhi-with-flight", title: "Same Day Tour of Amritsar from Delhi with Flight Tickets", description: "A same-day Amritsar tour from Delhi including flight tickets.", price: "From $210", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp" },
          },
          {
            title: "If you want the slower, scenic version",
            content: "Travelling by train instead of flight turns the trip into a 2-day overnight experience, giving genuine time at the Golden Temple for its evening ceremony rather than rushing in and out on a single day.",
            tourCard: { slug: "amritsar-golden-temple-tour-from-delhi-by-train", title: "Amritsar & Golden Temple Tour From Delhi By Train", description: "A 2-day, 1-night Amritsar and Golden Temple tour from Delhi by train.", price: "From $234", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp" },
          },
          {
            title: "If you want it bundled into the Golden Triangle",
            content: "Adding Amritsar onto a 7-day Golden Triangle itinerary with Agra and Jaipur is efficient for travellers who want to cover India's biggest highlights and the Golden Temple in a single longer trip.",
            tourCard: { slug: "from-delhi-7-day-golden-triangle-tour-with-amritsa", title: "From Delhi: 7-Day Golden Triangle Tour with Amritsar", description: "A 7-day Golden Triangle tour from Delhi that adds Amritsar.", price: "From $334", duration: "7 days", image: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp" },
          },
          {
            title: "If you want Shimla and Dharamshala too",
            content: "This longer 10-day version adds the hill stations of Shimla and Dharamshala alongside Amritsar and the Golden Triangle, for travellers with enough time for a much fuller tour of northern India.",
            tourCard: { slug: "golden-triangle-tour-w-amritsar-shimla", title: "Golden Triangle Tour w/ Amritsar Shimla & Dharamshala", description: "A 10-day tour combining the Golden Triangle with Amritsar, Shimla and Dharamshala.", price: "From $646", duration: "10 days", image: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Visit the Golden Temple in the evening if your itinerary allows it — the illuminated temple and the Palki Sahib ceremony are genuinely special at that hour. Time the Wagah border ceremony in advance, since it only runs once daily before sunset. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Amritsar tour from Delhi?", a: "A same-day tour by flight suits most visitors wanting a quick trip, or the train version if you'd rather have a genuine 2-day, overnight experience." },
          { q: "Should I fly or take the train to Amritsar from Delhi?", a: "Flying keeps it to a single long day; the train turns it into a slower 2-day trip with more time at the Golden Temple." },
          { q: "Can I combine Amritsar with the Golden Triangle?", a: "Yes, several multi-day tours bundle Amritsar with Agra and Jaipur, and longer versions add Shimla and Dharamshala too." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Amritsar tour from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A same-day tour by flight suits most visitors; the train version gives more time at the Golden Temple." } },
            { "@type": "Question", "name": "Should I fly or take the train to Amritsar from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Flying keeps it to one day; the train makes it a slower 2-day trip." } },
            { "@type": "Question", "name": "Can I combine Amritsar with the Golden Triangle?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, several multi-day tours bundle Amritsar with Agra and Jaipur." } },
          ],
        },
      };

    case "best-varanasi-tour-delhi":
      return {
        title: "Which Is the Best Varanasi Tour from Delhi?",
        seoTitle: "Best Varanasi Tour Delhi 2026: Real Options",
        description: "By fastest train, an overnight spiritual escape, or by flight for a single day — which Varanasi tour from Delhi to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **guided tour covering the Ganga Aarti ceremony and a boat ride** — it captures Varanasi's essential spiritual experience without requiring a full overnight trip. Every option below is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "from-delhi-varanasi-guided-tour-ganga-aarti-boat-r", title: "From Delhi: Varanasi Guided Tour – Ganga Aarti & Boat Ride", description: "A guided Varanasi tour from Delhi covering the Ganga Aarti ceremony and a boat ride.", price: "From $63", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp" },
          },
          {
            title: "Cheapest: by the fastest train",
            content: "Travelling by train instead of flight keeps the cost down while still giving a 2-day trip, worth it for budget-conscious travellers who don't mind the longer journey.",
            tourCard: { slug: "from-delhi-2-days-varanasi-tour-by-fastest-train", title: "From Delhi: 2 Days Varanasi Tour By Fastest Train", description: "A 2-day Varanasi tour from Delhi by the fastest available train.", price: "From $58", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp" },
          },
          {
            title: "If you want an overnight spiritual escape",
            content: "A private car version turns the trip into a genuine overnight spiritual escape, giving real time at the ghats for sunrise and evening ceremonies rather than a rushed single day.",
            tourCard: { slug: "delhi-varanasi-overnight-spiritual-escape-by-priva", title: "Delhi: Varanasi Overnight Spiritual Escape by Private Car", description: "An overnight spiritual escape to Varanasi from Delhi by private car.", price: "From $126", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp" },
          },
          {
            title: "If you're short on time: a single day by flight",
            content: "Flying to Varanasi and back in a single day makes India's holiest city reachable for travellers without time for an overnight, with a Ganges boat ride capturing the essential experience.",
            tourCard: { slug: "delhi-1-day-varanasi-tour-with-flight-sacred-boat", title: "Delhi: 1 Day Varanasi Tour with Flight & Sacred Boat Ride", description: "A single-day Varanasi tour from Delhi by flight with a sacred boat ride.", price: "From $157", duration: "8.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp" },
          },
          {
            title: "If you want it bundled into the Golden Triangle",
            content: "Adding Varanasi onto a 6-day Golden Triangle itinerary with Agra and Jaipur covers India's biggest highlights plus the spiritual heart of the country in a single longer trip.",
            tourCard: { slug: "6-day-golden-triangle-tour-with-varanasi-from", title: "6 Day Golden Triangle Tour with Varanasi from Delhi", description: "A 6-day Golden Triangle tour from Delhi that adds Varanasi.", price: "From $208", duration: "6 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-varanasi-guided-tour-ganga-aarti-boat-r/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Ganga Aarti ceremony happens every evening at sunset, so time your visit around it regardless of which tour you pick. Sunrise boat rides on the Ganges are the other must-do, best booked the evening before. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Varanasi tour from Delhi?", a: "A guided tour covering the Ganga Aarti ceremony and a boat ride suits most visitors wanting the core experience without a full overnight trip." },
          { q: "Should I fly or take the train to Varanasi from Delhi?", a: "Flying keeps it to a single long day; the train turns it into a slower, cheaper 2-day trip with more time at the ghats." },
          { q: "Can I combine Varanasi with the Golden Triangle?", a: "Yes, several multi-day tours bundle Varanasi with Agra and Jaipur, often over 6 to 8 days." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Varanasi tour from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A guided tour covering the Ganga Aarti ceremony and a boat ride suits most visitors." } },
            { "@type": "Question", "name": "Should I fly or take the train to Varanasi from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "Flying keeps it to one day; the train makes it a slower, cheaper 2-day trip." } },
            { "@type": "Question", "name": "Can I combine Varanasi with the Golden Triangle?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, several multi-day tours bundle Varanasi with Agra and Jaipur." } },
          ],
        },
      };

    case "best-mathura-vrindavan-tour-delhi":
      return {
        title: "Which Is the Best Mathura and Vrindavan Tour from Delhi?",
        seoTitle: "Best Mathura Vrindavan Tour Delhi 2026: Real Options",
        description: "Budget day trip with lunch, a private full-day version, a luxury tour, or a multi-day temple circuit — which Mathura and Vrindavan tour from Delhi to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **budget day trip with lunch included** — it covers the core pilgrimage sights tied to Krishna's birthplace and childhood without paying for extras you may not need. Every option below is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "delhi-mathura-and-vrindavan-day-trip-with-lunch", title: "Delhi: Mathura and Vrindavan Day Trip with Lunch", description: "A budget day trip to Mathura and Vrindavan from Delhi with lunch included.", price: "From $42", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "If you want it private, by car",
            content: "A private full-day version by car gives your own schedule rather than a shared group's, worth it for travellers who want more flexibility at each temple stop.",
            tourCard: { slug: "from-delhi-private-full-day-mathura-vrindavan", title: "From Delhi: Private Full Day Mathura & Vrindavan Tour by Car", description: "A private full-day Mathura and Vrindavan tour from Delhi by car.", price: "From $68", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "If you want a luxury version with a guide",
            content: "A private luxury tour with a dedicated guide is worth it for travellers who want higher comfort and a deeper explanation of the pilgrimage sites' significance rather than just transport and entry.",
            tourCard: { slug: "delhi-mathura-vrindavan-private-luxury-tour-with", title: "Delhi: Mathura & Vrindavan Private Luxury Tour with Guide", description: "A private luxury Mathura and Vrindavan tour from Delhi with a guide.", price: "From $78", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "If you want a fuller multi-day temple circuit",
            content: "A 3-day version gives genuine time across Mathura and Vrindavan's many temples, worth it for travellers with a specific devotional interest rather than a single rushed day.",
            tourCard: { slug: "from-delhi-3-day-mathura-vrindavan-temple-tour", title: "From Delhi: 3-Day Mathura & Vrindavan Temple Tour", description: "A 3-day Mathura and Vrindavan temple tour from Delhi.", price: "From $258", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and be ready for genuinely crowded temples, especially around festival dates tied to Krishna's life. Mathura and Vrindavan can also be bundled into a longer Golden Triangle itinerary if you want to combine the pilgrimage circuit with Agra and Jaipur. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Mathura and Vrindavan tour from Delhi?", a: "The budget day trip with lunch included suits most visitors wanting the core pilgrimage sights without extra cost." },
          { q: "How long does a Mathura and Vrindavan trip from Delhi take?", a: "Most day trips run 10 to 12 hours; a fuller temple circuit can extend to 3 days." },
          { q: "Can I combine Mathura and Vrindavan with the Golden Triangle?", a: "Yes, several multi-day tours bundle the pilgrimage circuit with Agra and Jaipur." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Mathura and Vrindavan tour from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "The budget day trip with lunch included suits most visitors." } },
            { "@type": "Question", "name": "How long does a Mathura and Vrindavan trip from Delhi take?", "acceptedAnswer": { "@type": "Answer", "text": "Most day trips run 10 to 12 hours." } },
            { "@type": "Question", "name": "Can I combine Mathura and Vrindavan with the Golden Triangle?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, several multi-day tours bundle it with Agra and Jaipur." } },
          ],
        },
      };

    case "best-old-delhi-tour":
      return {
        title: "Which Is the Best Old Delhi Tour?",
        seoTitle: "Best Old Delhi Tour 2026: 6 Real Options",
        description: "Food and heritage, street food night, Red Fort light show or a private full-day version — which Old Delhi tour to pick, and six real options for every budget.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most first-time visitors the best Old Delhi tour is a **guided food and heritage walk** through Chandni Chowk and the surrounding bazaars, since Old Delhi's real draw is the street food and chaotic lanes, not a single monument — a guide who knows which stall is actually worth the queue makes a genuine difference here. Six real options are below, one for each priority — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "delhi-private-old-delhi-food-and-heritage-tour", title: "Delhi: Private Old Delhi Food and Heritage Tour with Guide", description: "Chandni Chowk's street food and heritage, with a guide who knows the right stalls.", price: "From $164", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "Cheapest: a focused street food walk",
            content: "A shorter, lower-priced tour focused specifically on the food stalls and tastings, without the fuller heritage walk around it — good if street food is the actual draw and you want to keep the cost down.",
            tourCard: { slug: "delhi-old-delhi-street-food-tour-tastings", title: "Delhi: Old Delhi Street Food Tour & Tastings", description: "A focused food tour through Chandni Chowk's best stalls.", price: "From $36", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want it at night",
            content: "An evening version pairs street food with the bazaars and a tuk-tuk ride once the heat breaks and the lanes light up — a genuinely different atmosphere than the same streets at midday.",
            tourCard: { slug: "old-delhi-street-food-night-spices-bazaars-tuk", title: "Old Delhi: Street Food Night, Spices, Bazaars & Tuk Tuk Ride", description: "The same streets after dark, by tuk-tuk, once the heat breaks.", price: "From $21", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want the Red Fort light and sound show",
            content: "A dedicated evening show at the Red Fort tells the fort's history through light and narration against the walls themselves — worth doing as its own evening rather than squeezed into a daytime sightseeing circuit.",
            tourCard: { slug: "delhi-red-fort-guided-evening-light-sound-show", title: "Delhi: Red Fort Guided Evening Light & Sound Show", description: "The fort's history told through light and sound against its own walls.", price: "From $52", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want a female guide",
            content: "A tour led specifically by a female guide is worth knowing exists if that's a genuine preference for comfort navigating Old Delhi's crowded lanes and markets.",
            tourCard: { slug: "delhi-new-and-old-delhi-tour-with-female-guide", title: "Delhi: New And Old Delhi Tour With Female Guide", description: "Both new and old Delhi, led by a female guide.", price: "From $55", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If shopping is the real goal",
            content: "A private shopping tour with a local guide gets you into the Khari Baoli spice market and the fabric and jewellery lanes with someone who can actually help you bargain, rather than wandering in cold.",
            tourCard: { slug: "delhi-old-delhi-private-shopping-tour-with-local", title: "Delhi: Old Delhi Private Shopping Tour with Local Guide", description: "The spice market and bazaars with a guide who helps you bargain.", price: "From $84", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "What to actually watch for",
            content: "Old Delhi's lanes are genuinely crowded and a known spot for the \"monument is closed\" scam, where an unlicensed tout redirects you to a commission shop instead. A guide who's actually licensed and known to the operator removes this risk entirely — it's one of the clearest cases where a guided tour earns its price over going it alone. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Old Delhi tour?", a: "A guided food and heritage walk through Chandni Chowk suits most visitors, since a guide who knows the right stalls makes a real difference in the chaotic lanes." },
          { q: "Is the Old Delhi street food tour worth it over going alone?", a: "Yes for most visitors — a guide handles the ordering and knows which stalls are worth the queue, which matters in a neighbourhood with dozens of similar-looking options." },
          { q: "What is the 'monument is closed' scam in Old Delhi?", a: "An unlicensed tout claims a sight is closed and redirects tourists to a commission shop instead. A licensed guide from a vetted operator avoids this entirely." },
          { q: "Should I see the Red Fort during the day or at the evening light show?", a: "Both are worth doing separately — the daytime visit covers the fort itself, while the evening light and sound show tells its history through a different, more atmospheric format." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Old Delhi tour?", "acceptedAnswer": { "@type": "Answer", "text": "A guided food and heritage walk through Chandni Chowk suits most visitors." } },
            { "@type": "Question", "name": "Is the Old Delhi street food tour worth it over going alone?", "acceptedAnswer": { "@type": "Answer", "text": "Yes for most visitors — a guide handles ordering and knows which stalls are worth the queue." } },
            { "@type": "Question", "name": "What is the 'monument is closed' scam in Old Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "An unlicensed tout claims a sight is closed and redirects tourists to a commission shop." } },
            { "@type": "Question", "name": "Should I see the Red Fort during the day or at the evening light show?", "acceptedAnswer": { "@type": "Answer", "text": "Both are worth doing separately, for different experiences." } },
          ],
        },
      };

    case "best-india-gate-tour":
      return {
        title: "Which Is the Best India Gate Tour in Delhi?",
        seoTitle: "Best India Gate Tour Delhi 2026: 5 Real Options",
        description: "Night tour with Connaught Place, combined with Akshardham, an airport layover version or a half-day combo — which India Gate tour to pick, and five real options.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is a **night tour combining India Gate with Connaught Place**, since the monument is genuinely better lit and more atmospheric after dark, and pairing it with Connaught Place's markets and cafes turns a quick photo stop into a proper evening out. Five real options are below, one for each kind of visit — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "delhi-night-tour-with-india-gate-and-connaught", title: "Delhi: Night Tour with India Gate and Connaught Place", description: "India Gate lit up at night, paired with Connaught Place's markets and cafes.", price: "From $16", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want it combined with Akshardham",
            content: "Pairing India Gate with Akshardham Temple and Safdarjung Tomb in one evening covers three very different sights — a war memorial, a modern temple complex and a Mughal-era tomb — efficiently in a single night tour.",
            tourCard: { slug: "delhi-akshardham-temple-india-gate-safdarjung-nigh", title: "Delhi: Akshardham Temple India Gate & Safdarjung Night Tour", description: "Three very different Delhi landmarks in one evening.", price: "From $63", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you have an airport layover",
            content: "A dedicated layover tour covering India Gate plus airport transfers is built specifically for travellers with a long connection who want to see something of Delhi without the logistics risk of a standalone city trip.",
            tourCard: { slug: "india-gate-airport-guided-tour", title: "New Delhi: India Gate & Airport Guided Tour", description: "A layover-specific tour built around your flight connection.", price: "From $70", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want it combined with lunch and a cathedral stop",
            content: "A half-day tour adding the Sacred Heart Cathedral and lunch before or after India Gate is a good fit if you want a calmer, less rushed daytime version rather than the evening crowd.",
            tourCard: { slug: "delhi-half-day-sacred-heart-cathedral-lunch-india-", title: "Delhi: Half Day Sacred Heart Cathedral, Lunch & India Gate", description: "A calmer daytime version with lunch and a cathedral stop.", price: "From $26", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "What to actually expect",
            content: "India Gate is a public memorial with no entrance fee — most of what you're paying for in a tour is the guide's context (the memorial's WWI history, the Amar Jawan Jyoti eternal flame) and transport to and from your hotel, not an entrance ticket. Evenings and weekends draw large local crowds for picnics and ice cream vendors, which is part of the atmosphere, not a problem. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best India Gate tour in Delhi?", a: "A night tour combining India Gate with Connaught Place suits most visitors, since the monument is more atmospheric after dark and pairs well with the markets nearby." },
          { q: "Is there an entrance fee for India Gate?", a: "No, it's a public memorial with free access. A guided tour's cost covers the guide's context and transport, not an entrance ticket." },
          { q: "Is India Gate worth visiting during the day or at night?", a: "Night is generally considered the better experience, since the monument is lit and the atmosphere (including local families picnicking) is part of the draw." },
          { q: "Can I combine an India Gate tour with an airport layover?", a: "Yes — a dedicated layover tour exists that times the visit around flight connections and includes airport transfers." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best India Gate tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A night tour combining India Gate with Connaught Place suits most visitors." } },
            { "@type": "Question", "name": "Is there an entrance fee for India Gate?", "acceptedAnswer": { "@type": "Answer", "text": "No, it's a public memorial with free access." } },
            { "@type": "Question", "name": "Is India Gate worth visiting during the day or at night?", "acceptedAnswer": { "@type": "Answer", "text": "Night is generally considered the better experience, since the monument is lit." } },
            { "@type": "Question", "name": "Can I combine an India Gate tour with an airport layover?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — a dedicated layover tour exists built around flight connections." } },
          ],
        },
      };

    case "best-qutub-minar-tour":
      return {
        title: "Which Is the Best Qutub Minar Tour in Delhi?",
        seoTitle: "Best Qutub Minar Tour Delhi 2026: 6 Real Options",
        description: "Combined with Humayun's Tomb, a skip-the-line express version, a night tour or the light and sound show — which Qutub Minar tour to pick, and six real options.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is a **combined Qutub Minar and Humayun's Tomb private tour**, since both are UNESCO World Heritage Sites within a reasonable drive of each other and a guide explains the Qutub complex's layered history — the 73-metre minaret itself, plus the iron pillar and the ruins around it that most visitors walk past without context. Six real options are below, one for each priority — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "delhi-qutub-minar-and-humayuns-tomb-private", title: "Delhi: Qutub Minar and Humayun's Tomb Private Guided Tour", description: "Both UNESCO sites in one private tour, with context for both.", price: "From $60", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "Cheapest: a focused walking tour",
            content: "A straightforward UNESCO site walking tour covering just the Qutub Minar complex, without a wider combined itinerary — good if you're short on time or budget.",
            tourCard: { slug: "delhi-qutub-minar-unesco-world-heritage-site-walki", title: "Delhi: Qutub Minar UNESCO World Heritage Site Walking Tour", description: "A focused tour of the complex alone.", price: "From $18", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want it fast: skip-the-line with transfers",
            content: "A skip-the-line express version with transfers included removes the entrance queue and the logistics of getting there, good for travellers with a tight schedule who still want the guided context.",
            tourCard: { slug: "delhi-qutub-minar-skip-the-line-private-tour-with", title: "Delhi: Qutub Minar Skip-the-Line Private Tour with Transfers", description: "No queue, transfers handled, a faster version of the visit.", price: "From $45", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want it at night",
            content: "A heritage night tour sees the minaret lit differently than during the day, with far fewer visitors around — a genuinely different atmosphere worth considering as a separate evening rather than squeezed into a daytime sightseeing circuit.",
            tourCard: { slug: "delhi-qutub-minar-heritage-night-tour-with-guide", title: "Delhi: Qutub Minar Heritage Night Tour with Guide", description: "The complex lit at night, with far fewer visitors.", price: "From $30", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want the light and sound show",
            content: "A private tour built around the light and sound show tells the Qutub complex's history through narration and lighting against the ruins themselves, a different format from a standard daytime guided walk.",
            tourCard: { slug: "new-delhi-private-tour-of-qutub-minar-light-and", title: "New Delhi: Private Tour of Qutub Minar Light and Sound Show", description: "The complex's history told through light and sound after dark.", price: "From $11", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "If you want Humayun's Tomb added differently",
            content: "A half-day tour pairing Humayun's Tomb with the nearby Safdarjung Tomb instead of Qutub Minar is worth knowing about if you'd rather see Delhi's other major Mughal-era tomb complexes in one trip.",
            tourCard: { slug: "delhi-half-day-guided-tour-humayuns-tomb", title: "Delhi: Half-Day Guided Tour Humayun's Tomb & Safdarjung Tomb", description: "Two of Delhi's major Mughal tomb complexes, not including Qutub Minar.", price: "From $50", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp" },
          },
          {
            title: "What's actually worth knowing",
            content: "The Qutub Minar's iron pillar is famous for having resisted rust for over 1,600 years — a detail most self-guided visitors miss entirely without someone pointing out what makes it unusual. The complex gets genuinely hot and offers little shade by midday, so morning or late afternoon visits are more comfortable than midday ones. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Qutub Minar tour in Delhi?", a: "A combined Qutub Minar and Humayun's Tomb private tour suits most visitors, covering both UNESCO sites with historical context." },
          { q: "How long does a Qutub Minar visit take?", a: "A focused walking tour of the complex alone runs flexible/short; combined tours with Humayun's Tomb typically run 3-4 hours." },
          { q: "Is Qutub Minar worth visiting at night?", a: "Yes — a heritage night tour or the light and sound show offers a genuinely different, less crowded experience than the daytime visit." },
          { q: "What is special about the iron pillar at Qutub Minar?", a: "It has resisted rust for over 1,600 years, a detail most visitors miss without a guide pointing it out." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Qutub Minar tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A combined Qutub Minar and Humayun's Tomb private tour suits most visitors." } },
            { "@type": "Question", "name": "How long does a Qutub Minar visit take?", "acceptedAnswer": { "@type": "Answer", "text": "A focused walking tour runs short; combined tours typically run 3-4 hours." } },
            { "@type": "Question", "name": "Is Qutub Minar worth visiting at night?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — a night tour or light and sound show offers a different, less crowded experience." } },
            { "@type": "Question", "name": "What is special about the iron pillar at Qutub Minar?", "acceptedAnswer": { "@type": "Answer", "text": "It has resisted rust for over 1,600 years." } },
          ],
        },
      };

    case "best-akshardham-temple-tour-delhi":
      return {
        title: "Which Is the Best Akshardham Temple Tour in Delhi?",
        seoTitle: "Best Akshardham Temple Tour Delhi 2026 | Honest Comparison",
        description: "Compare real Akshardham Temple tours in Delhi — from an $10 budget light-show ticket to private combo tours with Lotus Temple, Red Fort, or a full Delhi day trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-old-delhi-private-shopping-tour-with-local/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Akshardham Temple's evening water-and-light show is one of Delhi's most popular attractions, and prices for seeing it range from around $10 for a basic ticket-plus-transfer to $70+ for a guided, pick-up-included experience. The temple itself doesn't charge for general entry, so most of the price difference comes down to transfer convenience, whether a guide explains the exhibitions inside, and what else gets bundled in around it.",
            tourCard: { slug: "delhi-akshardham-temple-tour-with-light-and-water-", title: "Delhi: Akshardham Temple Tour with Light and Water Show", description: "A standard, well-reviewed way to see the temple and its evening water-and-light show.", price: "From $34", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-akshardham-temple-tour-with-light-and-water-/img0/1600.webp" },
          },
          {
            title: "Cheapest: Basic Light Show Ticket",
            content: "If you just want the evening water-and-light show and a ride there and back, this is the cheapest entry point — no guide, no extra stops, just the show itself.",
            tourCard: { slug: "delhi-akshardham-light-water-show-private-tour-w", title: "Delhi: Akshardham Light & Water Show Private Tour w/ Options", description: "The most budget-friendly way to see the evening show with simple transport.", price: "From $10", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-akshardham-light-water-show-private-tour-w/img0/1600.webp" },
          },
          {
            title: "If You Want It Explained: Guided with Pickup",
            content: "A guided version with hotel pickup/drop-off adds someone to walk you through the exhibitions and the temple's symbolism, which matters here more than at most monuments — Akshardham's carvings and halls have a lot of detail a self-guided visit easily misses.",
            tourCard: { slug: "guided-akshardham-light-fountain-show-with-pick", title: "Guided Akshardham Light & Fountain Show with Pick-up & Drop", description: "A guided visit with door-to-door transport and context on what you're seeing.", price: "From $71", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/guided-akshardham-light-fountain-show-with-pick/img0/1600.webp" },
          },
          {
            title: "If You Want to Combine Temples: Lotus + Akshardham",
            content: "Delhi's Lotus Temple and Akshardham sit reasonably close together, and both reward a quiet, unhurried visit — this combo pairs them in one afternoon so you're not making two separate trips across the city.",
            tourCard: { slug: "delhi-private-city-tour-with-lotus-and-akshardham", title: "Delhi: Private City Tour with Lotus and Akshardham Temple", description: "A private half-day pairing two of Delhi's most visited modern temples.", price: "From $21", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-private-city-tour-with-lotus-and-akshardham/img0/1600.webp" },
          },
          {
            title: "If You Want a Fuller Day: Old & New Delhi Combo",
            content: "For travellers who want Akshardham folded into a broader Delhi sightseeing day rather than a standalone trip, this combines the evening show with stops across Old and New Delhi earlier in the day.",
            tourCard: { slug: "akshardham-water-light-show-with-old-new-delhi", title: "Akshardham Water & Light Show With Old & New Delhi Tour", description: "A full day of Delhi sightseeing that ends with the Akshardham evening show.", price: "From $44", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/akshardham-water-light-show-with-old-new-delhi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Akshardham doesn't allow cameras, phones, or bags inside — most tours mention this, but confirm it before you go so you're not caught off guard at security. The water-and-light show runs in the evening and tickets for it are separate from general temple entry, so check whether your tour's price already includes the show ticket or just the transport.",
          },
        ],
        faqs: [
          { q: "What is the best Akshardham Temple tour in Delhi?", a: "A standard guided tour with the evening water-and-light show suits most visitors; a basic ticket-plus-transfer option works if you just want the show itself." },
          { q: "Is Akshardham Temple entry free?", a: "General temple entry is free — most tour prices cover transport, a guide, and the evening water-and-light show ticket, which is separate." },
          { q: "Can I combine Akshardham with other Delhi sights?", a: "Yes — common pairings include Lotus Temple, Red Fort, India Gate, and a full Old & New Delhi day tour." },
          { q: "What can't I bring into Akshardham Temple?", a: "Cameras, phones, and bags are not allowed inside — confirm with your tour operator before you go." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Akshardham Temple tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A standard guided tour with the evening water-and-light show suits most visitors." } },
            { "@type": "Question", "name": "Is Akshardham Temple entry free?", "acceptedAnswer": { "@type": "Answer", "text": "General temple entry is free; tour prices cover transport, guiding, and the separate light-show ticket." } },
            { "@type": "Question", "name": "Can I combine Akshardham with other Delhi sights?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — Lotus Temple, Red Fort, India Gate, and full Delhi day tours are common pairings." } },
            { "@type": "Question", "name": "What can't I bring into Akshardham Temple?", "acceptedAnswer": { "@type": "Answer", "text": "Cameras, phones, and bags are not allowed inside." } },
          ],
        },
      };

    case "best-lotus-temple-tour-delhi":
      return {
        title: "Which Is the Best Lotus Temple Tour in Delhi?",
        seoTitle: "Best Lotus Temple Tour Delhi 2026 | Honest Comparison",
        description: "Compare real Lotus Temple tours in Delhi — from a $20 skip-the-line private tour to combos with Akshardham, ISKCON and Lodhi Garden.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-lotus-temple-private-tour-with-skip-the/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Lotus Temple's lotus-shaped marble architecture and meditative, silent-hall format make it one of Delhi's most visited sights, and most tours here are quick, private visits of an hour or so rather than long guided circuits — the real choice is usually whether to see it alone or combine it with Akshardham or ISKCON nearby, since all three sit within a reasonable drive of each other.",
            tourCard: { slug: "new-delhi-lotus-temple-private-tour-with-skip-the", title: "New Delhi: Lotus Temple Private Tour with Skip-the-Line", description: "A private visit to the Lotus Temple with a skip-the-line option to avoid the queue.", price: "From $20", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-lotus-temple-private-tour-with-skip-the/img0/1600.webp" },
          },
          {
            title: "Cheapest: Skip-the-Line Private Tour",
            content: "This is the lowest-priced way to see the Lotus Temple with a private guide, and it includes a skip-the-line option that matters here — the entry queue can be long on weekends and holidays.",
            tourCard: { slug: "new-delhi-lotus-temple-private-tour-with-skip-the", title: "New Delhi: Lotus Temple Private Tour with Skip-the-Line", description: "The most budget-friendly private Lotus Temple visit, with queue-skipping.", price: "From $20", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-lotus-temple-private-tour-with-skip-the/img0/1600.webp" },
          },
          {
            title: "If You Want a Dedicated Guided Visit",
            content: "This version is purely focused on the Lotus Temple with a guide explaining its Bahá'í architecture and symbolism in more depth — a good fit if you want context rather than just the photo.",
            tourCard: { slug: "delhi-private-lotus-temple-guided-tour", title: "Delhi: Private Lotus Temple Guided Tour", description: "A dedicated, guide-led visit to the Lotus Temple with full context on its design and meaning.", price: "From $40", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-private-lotus-temple-guided-tour/img0/1600.webp" },
          },
          {
            title: "If You Want to Combine with Akshardham",
            content: "Lotus Temple and Akshardham are both modern-era temples within reach of each other, and pairing them in one half-day trip is more efficient than two separate visits.",
            tourCard: { slug: "delhi-private-city-tour-with-lotus-and-akshardham", title: "Delhi: Private City Tour with Lotus and Akshardham Temple", description: "A private half-day pairing Delhi's two most-visited modern temples.", price: "From $21", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-private-city-tour-with-lotus-and-akshardham/img0/1600.webp" },
          },
          {
            title: "If You Want the Fullest Combo: ISKCON Added",
            content: "This tour adds the ISKCON temple to the Lotus Temple and Akshardham circuit — a good fit for travellers who specifically want to see Delhi's major temples in one trip rather than spread across multiple days.",
            tourCard: { slug: "private-tour-of-akshardham-iskcon-lotus-temple", title: "Private Tour of Akshardham, ISKCON & Lotus Temple - Delhi", description: "A private tour covering three of Delhi's major temples in one trip.", price: "From $57", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-of-akshardham-iskcon-lotus-temple/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Lotus Temple is a working house of worship — expect silence inside the main hall and modest dress. There's no photography allowed inside the hall itself, only in the gardens outside. Weekday mornings tend to have shorter queues than weekends."
          }
        ],
        faqs: [
          { q: "What is the best Lotus Temple tour in Delhi?", a: "A skip-the-line private tour is the cheapest and fastest option; a dedicated guided tour adds more context on its architecture and symbolism." },
          { q: "Can I combine Lotus Temple with other sights?", a: "Yes — Akshardham and ISKCON are both common pairings since they're nearby and also major Delhi temples." },
          { q: "Is photography allowed inside the Lotus Temple?", a: "No, not inside the main meditation hall — photography is only allowed in the gardens outside." },
          { q: "When is the best time to visit the Lotus Temple?", a: "Weekday mornings generally have shorter entry queues than weekends and holidays." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Lotus Temple tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A skip-the-line private tour is the cheapest and fastest; a dedicated guided tour adds more architectural context." } },
            { "@type": "Question", "name": "Can I combine Lotus Temple with other sights?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — Akshardham and ISKCON are common pairings nearby." } },
            { "@type": "Question", "name": "Is photography allowed inside the Lotus Temple?", "acceptedAnswer": { "@type": "Answer", "text": "No, only in the gardens outside the main hall." } },
            { "@type": "Question", "name": "When is the best time to visit the Lotus Temple?", "acceptedAnswer": { "@type": "Answer", "text": "Weekday mornings have shorter queues than weekends." } }
          ]
        },
      };

    case "best-red-fort-tour-delhi":
      return {
        title: "Which Is the Best Red Fort Tour in Delhi?",
        seoTitle: "Best Red Fort Tour Delhi 2026 | Honest Comparison",
        description: "Compare real Red Fort tours in Delhi — from a $6 entry ticket to a skip-the-line guided walk, the evening light and sound show, and combos with Jama Masjid and Humayun's Tomb.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-red-fort-skip-the-line-guided-tour-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Red Fort was the Mughal Empire's seat of power for nearly 200 years, and it's one of Delhi's most-visited monuments for exactly that reason — most tours here fall into three buckets: a basic entry ticket for those who just want to walk through on their own, a skip-the-line guided tour for first-timers who want context, and the evening light and sound show, which tells the fort's history after dark with a completely different atmosphere.",
            tourCard: { slug: "delhi-red-fort-skip-the-line-guided-tour-with", title: "Delhi: Red Fort Skip-The-Line Guided Tour with Entry Tickets", description: "The standard way to see the Red Fort with a guide and no queue.", price: "From $29", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-red-fort-skip-the-line-guided-tour-with/img0/1600.webp" },
          },
          {
            title: "Cheapest: Basic Entry Ticket",
            content: "If you're comfortable exploring without a guide, this is the lowest-priced way into the Red Fort — just the entry ticket, with optional add-ons if you want to upgrade later.",
            tourCard: { slug: "new-delhi-red-fort-entry-ticket-with-optional-add", title: "New Delhi: Red Fort Entry Ticket with Optional Add-Ons", description: "The most budget-friendly way into the Red Fort, with optional upgrades.", price: "From $6", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-red-fort-entry-ticket-with-optional-add/img0/1600.webp" },
          },
          {
            title: "Best for a UNESCO Walking Tour",
            content: "This walking tour frames the Red Fort specifically as the UNESCO World Heritage Site it is, with a guide who explains the fort's architecture and its role across Mughal history rather than just listing buildings.",
            tourCard: { slug: "delhi-unesco-world-heritage-walking-tour-of-red", title: "Delhi: UNESCO World Heritage Walking Tour of Red Fort", description: "A UNESCO-framed walking tour explaining the fort's full historical significance.", price: "From $15", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-unesco-world-heritage-walking-tour-of-red/img0/1600.webp" },
          },
          {
            title: "Best at Night: Evening Light & Sound Show",
            content: "The Red Fort tells its own history after dark through a light and sound show projected onto the fort's walls — a genuinely different experience from the daytime visit, and worth doing as a second visit rather than a substitute for the daytime tour.",
            tourCard: { slug: "delhi-red-fort-guided-evening-light-sound-show", title: "Delhi: Red Fort Guided Evening Light & Sound Show", description: "The fort's history told after dark through a light and sound show.", price: "From $52", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-red-fort-guided-evening-light-sound-show/img0/1600.webp" },
          },
          {
            title: "Best Combo: Jama Masjid & Chandni Chowk",
            content: "This tour pairs the Red Fort with Jama Masjid (India's largest mosque) and a walk through Chandni Chowk's old bazaar lanes — a good fit for travellers who want the Red Fort folded into a broader Old Delhi sightseeing day.",
            tourCard: { slug: "old-delhi-red-fort-jama-masjid-chandi-chowk", title: "Old Delhi: Red Fort, Jama Masjid & Chandi Chowk Guided Tour", description: "A combined Old Delhi circuit built around the Red Fort.", price: "From $20", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-red-fort-jama-masjid-chandi-chowk/img0/1600.webp" },
          },
          {
            title: "Best Combo: Red Fort & Humayun's Tomb",
            content: "This tour pairs the Mughal-era Red Fort with Humayun's Tomb, the other major Mughal monument in Delhi — both skip-the-line, making it an efficient way to cover two UNESCO sites in one trip.",
            tourCard: { slug: "delhi-red-fort-humayuns-tomb-skip-the-line-guided", title: "Delhi: Red Fort, Humayun's Tomb Skip The Line Guided Tour", description: "Two of Delhi's major Mughal monuments in one skip-the-line tour.", price: "From $27", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-red-fort-humayuns-tomb-skip-the-line-guided/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Security checks at the Red Fort are strict — avoid large bags, tripods, and food items to move through entry faster. The fort is closed on Mondays, so plan accordingly if your itinerary is tight. Morning visits are cooler and less crowded than afternoon ones."
          }
        ],
        faqs: [
          { q: "What is the best Red Fort tour in Delhi?", a: "A skip-the-line guided tour suits most first-time visitors; a basic entry ticket works if you're comfortable exploring on your own." },
          { q: "Is the Red Fort light and sound show worth it?", a: "Yes, as a second visit — it tells the fort's history after dark in a genuinely different format from the daytime tour." },
          { q: "What can the Red Fort be combined with?", a: "Jama Masjid and Chandni Chowk for an Old Delhi circuit, or Humayun's Tomb for a Mughal-monuments focused day." },
          { q: "Is the Red Fort open every day?", a: "No — it's closed on Mondays, so plan your Delhi itinerary around that." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Red Fort tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A skip-the-line guided tour suits most first-time visitors." } },
            { "@type": "Question", "name": "Is the Red Fort light and sound show worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, as a second visit — it tells the fort's history after dark." } },
            { "@type": "Question", "name": "What can the Red Fort be combined with?", "acceptedAnswer": { "@type": "Answer", "text": "Jama Masjid/Chandni Chowk, or Humayun's Tomb." } },
            { "@type": "Question", "name": "Is the Red Fort open every day?", "acceptedAnswer": { "@type": "Answer", "text": "No — it's closed on Mondays." } }
          ]
        },
      };

    case "best-ranthambore-tiger-safari-tour-delhi":
      return {
        title: "Which Is the Best Ranthambore Tiger Safari Tour from Delhi?",
        seoTitle: "Best Ranthambore Tiger Safari Tour from Delhi 2026",
        description: "A single day trip, a 2-day safari expedition, a combo with Agra, or the full Golden Triangle plus Ranthambore: an honest comparison of tiger safari tours from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-ranthambore-national-park-day-trip/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ranthambore is roughly a 5 to 6 hour drive from Delhi, so most travelers either commit to a long single day covering the drive and a safari, or build it into a 2-day or multi-day trip that doesn't rush the journey. For most people the best option is a dedicated 2-day safari expedition with a car and guide, giving two separate safari drives rather than squeezing everything into one exhausting day trip.",
            tourCard: { slug: "delhi-2-day-ranthambore-safari-expedition-with", title: "Delhi: 2-Day Ranthambore Safari Expedition with Car & Guide", description: "A 2-day Ranthambore tiger safari trip from Delhi with two separate safari drives.", price: "From $141", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-2-day-ranthambore-safari-expedition-with/img0/1600.webp" },
          },
          {
            title: "Cheapest: Single Day Trip",
            content: "A long single day covering the drive and one safari is the lowest-commitment option, worth it for travelers genuinely short on time who are willing to accept a very long day and only one shot at a tiger sighting.",
            tourCard: { slug: "from-delhi-ranthambore-national-park-day-trip", title: "From Delhi: Ranthambore National Park Day Trip with Safari", description: "A single long day trip from Delhi covering the drive and one safari.", price: "From $157", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-ranthambore-national-park-day-trip/img0/1600.webp" },
          },
          {
            title: "Best Combo: Agra and Ranthambore",
            content: "This pairs a Ranthambore safari with the Taj Mahal and Agra Fort, worth it for travelers who want to combine the wildlife safari with Agra's monuments rather than treating them as two separate trips from Delhi.",
            tourCard: { slug: "2-day-agra-and-ranthambore-tour-from-delhi", title: "2-Day Agra and Ranthambore Tour from Delhi", description: "A 2-day combo of Agra's monuments and a Ranthambore tiger safari.", price: "From $188", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-agra-and-ranthambore-tour-from-delhi/img0/1600.webp" },
          },
          {
            title: "Most Comprehensive: Golden Triangle with Ranthambore",
            content: "This fits Delhi, Agra, and Jaipur's full Golden Triangle circuit together with a Ranthambore safari over four days, worth it for travelers who want to see India's three most iconic cities and tigers in a single, well-paced trip rather than booking separate excursions.",
            tourCard: { slug: "from-delhi-4-day-golden-triangle-ranthambore-tour", title: "From Delhi: 4-Day Golden Triangle & Ranthambore Guided Tour", description: "The full 4-day Golden Triangle circuit combined with a Ranthambore tiger safari.", price: "From $110", duration: "4 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-4-day-golden-triangle-ranthambore-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ranthambore National Park closes entirely during the monsoon (roughly July to September), so plan outside that window if a tiger sighting matters to you. Tiger sightings are never guaranteed on any single safari, so a 2-day trip with two separate drives genuinely improves your odds over a single-day visit with only one chance."
          }
        ],
        faqs: [
          { q: "What is the best Ranthambore tiger safari tour from Delhi?", a: "A 2-day safari expedition with two separate drives gives better odds of a tiger sighting than a single long day trip, and suits most travelers better than rushing the 5 to 6 hour drive each way in one day." },
          { q: "Can Ranthambore be combined with Agra or the Golden Triangle?", a: "Yes, several tours pair a Ranthambore safari with Agra's Taj Mahal and Agra Fort, or with the full Delhi-Agra-Jaipur Golden Triangle circuit over 4 or more days." },
          { q: "Are tiger sightings guaranteed at Ranthambore?", a: "No, sightings are never guaranteed on any safari, which is why a 2-day trip with two separate drives improves your odds over a single-day visit with only one chance." },
          { q: "When is Ranthambore National Park closed?", a: "The park closes entirely during the monsoon season, roughly July through September, so plan a safari trip outside that window." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Ranthambore tiger safari tour from Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A 2-day safari expedition with two separate drives gives better odds than a single long day trip." } },
            { "@type": "Question", "name": "Can Ranthambore be combined with Agra or the Golden Triangle?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, several tours pair it with Agra or the full Delhi-Agra-Jaipur Golden Triangle circuit." } },
            { "@type": "Question", "name": "Are tiger sightings guaranteed at Ranthambore?", "acceptedAnswer": { "@type": "Answer", "text": "No, which is why a 2-day trip with two drives improves the odds over a single visit." } }
          ]
        },
      };

    case "best-humayuns-tomb-tour-delhi":
      return {
        title: "Which Is the Best Humayun's Tomb Tour in Delhi?",
        seoTitle: "Best Humayun's Tomb Tour Delhi 2026: 4 Real Options",
        description: "A budget skip-the-line tour with hotel pickup, a private guided visit, a Safdarjung Tomb combo, or a Qutub Minar pairing: an honest comparison of Humayun's Tomb tours in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-skip-the-line-humayuns-tomb-tour-with-hotel/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see Humayun's Tomb is a skip-the-line tour with hotel pickup, since the Mughal garden-tomb, widely considered the architectural predecessor to the Taj Mahal, is the main draw and skipping the entry queue saves genuine time.",
            tourCard: { slug: "delhi-skip-the-line-humayuns-tomb-tour-with-hotel", title: "Delhi: Skip-the-Line Humayun's Tomb Tour with Hotel Pick Up", description: "A skip-the-line tour of Humayun's Tomb with hotel pickup.", price: "From $37", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-skip-the-line-humayuns-tomb-tour-with-hotel/img0/1600.webp" },
          },
          {
            title: "Cheapest: Private Tour with Entry Ticket",
            content: "A short private guided visit with entry ticket included, worth it for travelers who want a focused, affordable visit without a longer half-day commitment.",
            tourCard: { slug: "delhi-private-humayuns-tomb-guided-tour-with-entry", title: "Delhi: Private Humayun's Tomb Guided Tour with Entry Ticket", description: "A private guided visit to Humayun's Tomb with entry ticket included.", price: "From $28", duration: "0.4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-private-humayuns-tomb-guided-tour-with-entry/img0/1600.webp" },
          },
          {
            title: "If you want another Mughal tomb added",
            content: "This version pairs Humayun's Tomb with Safdarjung Tomb, a smaller, later Mughal garden-tomb nearby, worth it for travelers who want to compare two generations of Mughal tomb architecture in one visit.",
            tourCard: { slug: "delhi-half-day-guided-tour-humayuns-tomb", title: "Delhi: Half-Day Guided Tour Humayun's Tomb & Safdarjung Tomb", description: "A half-day tour pairing Humayun's Tomb with Safdarjung Tomb.", price: "From $50", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-half-day-guided-tour-humayuns-tomb/img0/1600.webp" },
          },
          {
            title: "If you want Qutub Minar added instead",
            content: "This version pairs Humayun's Tomb with Qutub Minar, Delhi's tallest brick minaret and another UNESCO World Heritage Site, worth it for travelers who want two of Delhi's major UNESCO sites covered together.",
            tourCard: { slug: "delhi-qutub-minar-and-humayuns-tomb-private", title: "Delhi: Qutub Minar and Humayun's Tomb Private Guided Tour", description: "A private guided tour combining Qutub Minar and Humayun's Tomb.", price: "From $60", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-qutub-minar-and-humayuns-tomb-private/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Humayun's Tomb's symmetrical gardens and reflecting pools are genuinely at their best in soft morning or late-afternoon light, so avoid a midday visit if photos matter to you. Security checks at the entrance are straightforward but avoid large bags or tripods to move through faster."
          }
        ],
        faqs: [
          { q: "What is the best Humayun's Tomb tour in Delhi?", a: "A skip-the-line tour with hotel pickup suits most visitors; a private tour with entry ticket works for a shorter, more affordable visit." },
          { q: "Why is Humayun's Tomb significant?", a: "It's widely considered the architectural predecessor to the Taj Mahal, built decades earlier using a similar garden-tomb layout and red sandstone and marble combination." },
          { q: "Can Humayun's Tomb be combined with other sites?", a: "Yes, it's commonly paired with the nearby Safdarjung Tomb or with Qutub Minar for a fuller Delhi heritage day." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Humayun's Tomb tour in Delhi?", "acceptedAnswer": { "@type": "Answer", "text": "A skip-the-line tour with hotel pickup suits most visitors." } },
            { "@type": "Question", "name": "Why is Humayun's Tomb significant?", "acceptedAnswer": { "@type": "Answer", "text": "It's widely considered the architectural predecessor to the Taj Mahal." } }
          ]
        },
      };

    case "is-humayuns-tomb-tour-worth-it-delhi":
      return {
        title: "Is the Humayun's Tomb Skip-the-Line Tour Worth It in Delhi?",
        description: "An honest look at Humayun's Tomb, a UNESCO World Heritage Site and an architectural predecessor to the Taj Mahal.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-skip-the-line-humayuns-tomb-tour-with-hotel/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Humayun's Tomb is a UNESCO World Heritage Site and the Mughal garden-tomb style that directly influenced the Taj Mahal's design decades later — a genuinely significant site often skipped in favor of the Red Fort and Qutub Minar.",
            tourCard: { slug: "delhi-skip-the-line-humayuns-tomb-tour-with-hotel", title: "Delhi: Skip-the-Line Humayun's Tomb Tour with Hotel Pick Up", description: "A skip-the-line tour of Humayun's Tomb with hotel pickup.", price: "From $37", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-skip-the-line-humayuns-tomb-tour-with-hotel/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Worth visiting before or after the Taj Mahal, since seeing the architectural predecessor adds context to the later, more famous monument." },
        ],
        faqs: [
          { q: "Why is Humayun's Tomb significant?", a: "It's a UNESCO World Heritage Site and the Mughal garden-tomb style that directly influenced the Taj Mahal's design." },
        ],
      };

    case "is-chandni-chowk-food-tour-worth-it-delhi":
      return {
        title: "Is the Chandni Chowk Food Tour Worth It in Delhi?",
        description: "An honest look at the Chandni Chowk Old Delhi food tour with a local guide.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chandni-chowk-old-delhi-food-tour-with-local-guide/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Chandni Chowk, one of India's oldest and busiest markets, is best navigated with a local guide who knows which centuries-old stalls are worth the stop — genuinely overwhelming and disorienting without one.",
            tourCard: { slug: "chandni-chowk-old-delhi-food-tour-with-local-guide", title: "Chandni Chowk Old Delhi Food Tour with Local Guide", description: "A food tour through Chandni Chowk with a local guide.", price: "From $7", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chandni-chowk-old-delhi-food-tour-with-local-guide/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go hungry and wear comfortable shoes — the market's narrow lanes involve a lot of walking between stalls." },
        ],
        faqs: [
          { q: "Is the Chandni Chowk food tour worth it?", a: "Yes, at a very low price, and a guide makes this chaotic, historic market far easier to navigate." },
        ],
      };

    case "is-cooking-class-worth-it-delhi":
      return {
        title: "Is an Indian Cooking Class Worth It in Delhi?",
        description: "An honest look at Delhi's Indian cooking class held in a local home with a meal.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-indian-cooking-class-in-local-home-with-meal/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cooking at a local home rather than a commercial kitchen gives genuine insight into everyday Indian cooking, not just restaurant dishes — a relaxed cultural activity to pair with Delhi's monument-heavy sightseeing.",
            tourCard: { slug: "delhi-indian-cooking-class-in-local-home-with-meal", title: "Delhi: Indian Cooking Class in Local Home with Meal", description: "An Indian cooking class in a local home with a meal.", price: "From $35", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-indian-cooking-class-in-local-home-with-meal/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good evening activity after a day of temple and fort sightseeing, since it's lower-effort and ends with a meal." },
        ],
        faqs: [
          { q: "Is an Indian cooking class worth it in Delhi?", a: "Yes, especially at a local home, which gives genuine insight beyond restaurant-style dishes." },
        ],
      };

    case "is-lodhi-art-district-walk-worth-it-delhi":
      return {
        title: "Is the Lodhi Art District Street Art Walk Worth It in Delhi?",
        description: "An honest look at Delhi's Lodhi Art District, India's first open-air public art district.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-street-art-walk-lodhi-art-district-urban/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Lodhi Art District is India's first open-air public art district, with large-scale murals covering residential buildings by artists from India and abroad — a modern, visually striking contrast to Delhi's historical monuments.",
            tourCard: { slug: "delhi-street-art-walk-lodhi-art-district-urban", title: "Delhi Street Art Walk: Lodhi Art District & Urban Stories", description: "A street art walk through the Lodhi Art District.", price: "From $37", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-street-art-walk-lodhi-art-district-urban/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good break from monument-heavy sightseeing, and a genuinely photogenic contrast to Delhi's Mughal-era architecture." },
        ],
        faqs: [
          { q: "What is the Lodhi Art District?", a: "India's first open-air public art district, featuring large-scale murals by Indian and international artists." },
        ],
      };

    case "is-jim-corbett-tour-worth-it-delhi":
      return {
        title: "Is the Jim Corbett National Park Tour Worth It from Delhi?",
        description: "An honest look at the 2-day Jim Corbett National Park tour from Delhi, India's oldest national park and a top tiger-spotting destination, distinct from the capital's historic monuments.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-jim-corbett-national-park-tour-from-delhi/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Jim Corbett is India's oldest national park and one of its best-known tiger reserves, a genuinely different kind of trip from Delhi's historic monuments — a wildlife safari experience worth it for travelers wanting a real shot at seeing a tiger in the wild.",
            tourCard: { slug: "2-day-jim-corbett-national-park-tour-from-delhi", title: "2-Day Jim Corbett National Park Tour from Delhi", description: "A 2-day tiger-spotting safari tour to Jim Corbett National Park from Delhi.", price: "From $364", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-jim-corbett-national-park-tour-from-delhi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Tiger sightings are never guaranteed on any single safari, so set expectations accordingly — the broader wildlife and landscape are worthwhile regardless." },
        ],
        faqs: [
          { q: "Is the Jim Corbett tour worth it from Delhi?", a: "Yes, for a genuine wildlife safari experience and a real shot at seeing a tiger, a completely different trip from Delhi's historic sightseeing." },
        ],
      };

    case "is-kuno-national-park-tour-worth-it-delhi":
      return {
        title: "Is the Kuno National Park Tour Worth It from Delhi?",
        description: "An honest look at the 2-day Kuno National Park tour from Delhi, home to India's reintroduced cheetah population, a genuinely unique wildlife destination.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-days-kuno-national-park-from-delhi-by-train/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kuno National Park is home to India's reintroduced African cheetah population, part of a globally watched conservation project — a genuinely unique wildlife destination that most visitors to Delhi have never heard of, let alone visited.",
            tourCard: { slug: "2-days-kuno-national-park-from-delhi-by-train", title: "2-Day Kuno National Park Tour from Delhi by Train", description: "A 2-day tour to Kuno National Park from Delhi by train, home to India's reintroduced cheetahs.", price: "From $209", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-days-kuno-national-park-from-delhi-by-train/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "As a newer wildlife tourism destination, confirm current safari availability and cheetah-sighting access with your operator before booking." },
        ],
        faqs: [
          { q: "Is the Kuno National Park tour worth it from Delhi?", a: "Yes, for a genuinely unique wildlife experience seeing India's reintroduced cheetah population, a destination most visitors never discover." },
        ],
      };

    case "is-gandhi-smriti-raj-ghat-tour-worth-it-delhi":
      return {
        title: "Is the Gandhi Smriti, Museum & Raj Ghat Tour Worth It in Delhi?",
        description: "An honest look at the Gandhi Smriti, Museum and Raj Ghat private tour, sites tied to Mahatma Gandhi's life and assassination.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-gandhi-smriti-museum-raj-ghat-private-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Gandhi Smriti is the house where Mahatma Gandhi spent his final days and was assassinated, and Raj Ghat is his memorial cremation site — a genuinely moving, historically significant stop distinct from Delhi's Mughal-era monuments.",
            tourCard: { slug: "delhi-gandhi-smriti-museum-raj-ghat-private-tour", title: "Delhi: Gandhi Smriti, Museum & Raj Ghat Private Tour", description: "A private tour of Gandhi Smriti, its museum, and Raj Ghat.", price: "From $13", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-gandhi-smriti-museum-raj-ghat-private-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a solemn, reflective site rather than a casual sightseeing stop — allow time to actually take it in rather than rushing through.",
          },
        ],
        faqs: [
          { q: "Is the Gandhi Smriti and Raj Ghat tour worth it in Delhi?", a: "Yes, for genuine historical significance tied to Mahatma Gandhi's life and death, a solemn and different experience from the city's Mughal monuments." },
        ],
      };

    case "is-jantar-mantar-tour-worth-it-delhi":
      return {
        title: "Is Jantar Mantar Worth Visiting in Delhi?",
        description: "An honest look at Delhi's Jantar Mantar, an 18th-century astronomical observatory.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-jantar-mantar-ancient-astronomical/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Jantar Mantar is a genuinely functional 18th-century astronomical observatory, with large stone instruments originally built to track celestial positions — a distinctly scientific, visually striking stop unlike anything else in central Delhi.",
            tourCard: { slug: "delhi-jantar-mantar-ancient-astronomical", title: "Delhi: Jantar Mantar - Ancient Astronomical Observatory", description: "A visit to Jantar Mantar, Delhi's 18th-century astronomical observatory.", price: "From $16", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-jantar-mantar-ancient-astronomical/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A guide adds real value here, since the instruments' astronomical function isn't obvious without explanation.",
          },
        ],
        faqs: [
          { q: "Is Jantar Mantar worth visiting in Delhi?", a: "Yes, it's a genuinely functional 18th-century observatory with large, visually striking instruments — a good guide makes the science behind them click." },
        ],
      };

    case "is-sanjay-colony-slum-tour-worth-it-delhi":
      return {
        title: "Is the Ethical Sanjay Colony Slum Tour Worth It in Delhi?",
        description: "An honest, balanced look at the ethical Sanjay Colony slum tour with a local guide in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-ethical-sanjay-colony-slum-tour-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This tour is explicitly framed as ethical and led by a local guide from the community, aiming to show resourcefulness and daily life rather than treat poverty as a spectacle — whether it's right for you depends on whether you're comfortable with the format and confident the specific operator genuinely benefits the community it visits.",
            tourCard: { slug: "new-delhi-ethical-sanjay-colony-slum-tour-with", title: "New Delhi - Ethical Sanjay Colony Slum Tour with Local guide", description: "An ethically-framed walking tour of Sanjay Colony with a local guide.", price: "From $20", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-ethical-sanjay-colony-slum-tour-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask the operator directly how proceeds support the community and whether residents have consented to the tours — a genuinely ethical operator should answer this clearly and specifically, not vaguely.",
          },
        ],
        faqs: [
          { q: "Is a slum tour in Delhi ethical?", a: "It depends entirely on the specific operator — ask directly how the community benefits and whether residents have consented, and expect a clear, specific answer." },
          { q: "Is the Sanjay Colony tour worth it?", a: "It can be, for travelers genuinely interested in community resourcefulness rather than treating poverty as a spectacle — confirm the operator's community-benefit model before booking." },
        ],
      };

    case "is-hauz-khas-deer-park-tour-worth-it-delhi":
      return {
        title: "Is the Deer Park and Hauz Khas Village Walking Tour Worth It in Delhi?",
        description: "An honest look at the Deer Park and Hauz Khas Village walking tour, pairing a 14th-century ruin complex with Delhi's trendy boutique district.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-deer-park-and-hauz-khas-village-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hauz Khas pairs a genuine 14th-century madrasa and tomb complex overlooking a reservoir with an adjacent village now full of boutiques, cafes, and art galleries — an unusual, worthwhile combination of medieval ruins and contemporary Delhi lifestyle in one walk.",
            tourCard: { slug: "delhi-deer-park-and-hauz-khas-village-walking-tour", title: "Delhi: Deer Park and Hauz Khas Village Walking Tour", description: "A walking tour of Deer Park and Hauz Khas Village.", price: "From $18", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-deer-park-and-hauz-khas-village-walking-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Budget time to linger in the village's cafes afterward — it's a good spot to relax rather than rushing to the next stop.",
          },
        ],
        faqs: [
          { q: "Is the Hauz Khas and Deer Park tour worth it in Delhi?", a: "Yes, for an unusual combination of genuine 14th-century ruins and Delhi's trendy contemporary boutique scene in one walk." },
        ],
      };

    case "best-shopping-tour-delhi":
      return {
        title: "Which Is the Best Guided Shopping Tour in Delhi?",
        seoTitle: "Best Delhi Shopping Tour 2026 | Honest Comparison",
        description: "Compare real guided shopping tours in Delhi — from a $11 gems and handicraft tour to a full-day custom shopping experience with a female guide.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-guided-shopping-tour-for-gems-jewellery/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Delhi's guided shopping tours generally differ by focus (gems and handicrafts versus general shopping) and format (half-day versus full-day, with or without a female guide) rather than destination — most visit a similar mix of markets and craft outlets.",
            tourCard: { slug: "delhi-guided-shopping-tour-for-gems-jewellery", title: "Delhi: Guided Shopping Tour For Gems, Jewellery & Handicraft", description: "A guided shopping tour focused on gems, jewellery, and handicrafts.", price: "From $11", duration: "5.2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/feffb0560d1a3941a275e8d7dd3dc991674b524e52052eaee07323adcd78822b.jpg" },
          },
          {
            title: "Cheapest, Gem & Handicraft Focused",
            content: "At $11, this is the lowest-priced option and focuses specifically on gems, jewellery, and handicrafts rather than general shopping.",
            tourCard: { slug: "delhi-guided-shopping-tour-for-gems-jewellery", title: "Delhi: Guided Shopping Tour For Gems, Jewellery & Handicraft", description: "The budget-friendly, craft-focused shopping tour.", price: "From $11", duration: "5.2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/feffb0560d1a3941a275e8d7dd3dc991674b524e52052eaee07323adcd78822b.jpg" },
          },
          {
            title: "Best All-Rounder with an Expert Guide",
            content: "This covers a broader range of shopping destinations with an expert guide over a longer day, better if you don't want to limit yourself to gems and handicrafts alone.",
            tourCard: { slug: "delhi-guided-shopping-tour-experience-with-expert", title: "Delhi: Guided Shopping Tour Experience with Expert", description: "A broader, full-day shopping tour with an expert guide.", price: "From $12", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-guided-shopping-tour-experience-with-expert/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Be aware that some shopping tours route through outlets that pay guide commissions — ask your operator directly whether they do this, and feel free to decline specific stops that don't interest you."
          }
        ],
        faqs: [
          { q: "What is the best shopping tour in Delhi?", a: "A gems-and-handicraft-focused tour suits most budgets; go for the full-day expert-guided version if you want a broader range of shopping stops." },
          { q: "Do Delhi shopping tours take commissions from stores?", a: "Some do — ask your operator directly, and feel free to skip specific stops that don't interest you." }
        ],
      };

    case "is-garden-of-five-senses-tour-worth-it-delhi":
      return {
        title: "Is the Garden of Five Senses Tour Worth It in Delhi?",
        description: "An honest look at the Garden of Five Senses guided tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-garden-of-five-senses-guided-tour-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This themed public garden, built around sculpture, landscaping, and sensory-focused design, is a genuinely relaxed green space distinct from Delhi's monument-heavy sightseeing, worth it specifically as a slower-paced break between busier historical sites.",
            tourCard: { slug: "delhi-garden-of-five-senses-guided-tour-with", title: "Delhi: Garden of Five Senses Guided Tour with Pickup", description: "A guided tour of the Garden of Five Senses in Delhi.", price: "From $21", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-garden-of-five-senses-guided-tour-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for a slower afternoon between busier monument visits, rather than a must-see on its own.",
          },
        ],
        faqs: [
          { q: "Is the Garden of Five Senses worth it in Delhi?", a: "Yes, as a relaxed green space between busier sightseeing stops, though it's not an essential must-see on its own." },
        ],
      };

    case "is-purana-qila-tour-worth-it-delhi":
      return {
        title: "Is the Purana Qila (Old Fort) Walking Tour Worth It in Delhi?",
        description: "An honest look at the 16th-century Purana Qila walking tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-16th-century-fort-purana-qila-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Purana Qila is a genuinely older, quieter fort than the Red Fort, with far fewer crowds and a layered history tied to some of Delhi's earliest settlements, worth it specifically for travelers wanting a more contemplative historical site.",
            tourCard: { slug: "delhi-16th-century-fort-purana-qila-walking-tour", title: "Delhi: 16th Century Fort - Purana Qila Walking Tour", description: "A walking tour of the 16th-century Purana Qila fort.", price: "From $23", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-16th-century-fort-purana-qila-walking-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go for the quieter, more contemplative experience here specifically if the Red Fort's crowds didn't suit you.",
          },
        ],
        faqs: [
          { q: "Is the Purana Qila tour worth it in Delhi?", a: "Yes, for a quieter, less-crowded historical fort with a genuinely layered history, a good alternative to the busier Red Fort." },
        ],
      };

    case "is-khari-bawli-spice-market-tour-worth-it-delhi":
      return {
        title: "Is the Khari Bawli Spice Market Tour Worth It in Delhi?",
        description: "An honest look at the Khari Bawli spice market tour in Old Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-khari-bawli-asias-largest-spice-market/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Khari Bawli is genuinely Asia's largest spice market, and walking through its narrow, aromatic lanes gives a sensory experience that's hard to replicate anywhere else in the city, distinct from the general Old Delhi street food and shopping walks.",
            tourCard: { slug: "old-delhi-khari-bawli-asias-largest-spice-market", title: "Old Delhi: Khari Bawli - Asia's Largest Spice Market", description: "A guided tour of the Khari Bawli spice market in Old Delhi.", price: "From $23", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-khari-bawli-asias-largest-spice-market/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuinely narrow, crowded lanes — this is a real working market, not a curated tourist stall setup.",
          },
        ],
        faqs: [
          { q: "Is the Khari Bawli spice market tour worth it in Delhi?", a: "Yes, for a genuinely sensory experience at Asia's largest spice market, distinct from the city's general street food walks." },
        ],
      };

    case "is-gurudwara-bangla-sahib-tour-worth-it-delhi":
      return {
        title: "Is the Gurudwara Bangla Sahib Tour Worth It in Delhi?",
        description: "An honest look at the Gurudwara Bangla Sahib tour in Delhi, a prominent Sikh house of worship.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-gurudwara-bangla-sahib-faith-culture-and-pea/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bangla Sahib is a genuinely significant Sikh gurudwara with a striking golden dome and a community kitchen (langar) serving free meals to thousands daily, giving real insight into Sikh faith and community practice distinct from Delhi's Hindu temples and mosques.",
            tourCard: { slug: "delhi-gurudwara-bangla-sahib-faith-culture-and-pea", title: "Delhi: Gurudwara Bangla Sahib - Faith, Culture and Peace", description: "A guided tour of the Gurudwara Bangla Sahib in Delhi.", price: "From $27", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-gurudwara-bangla-sahib-faith-culture-and-pea/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Cover your head, remove your shoes, and consider volunteering briefly in the community kitchen — it's open to all visitors and a genuine way to engage with the site.",
          },
        ],
        faqs: [
          { q: "Is the Gurudwara Bangla Sahib tour worth it in Delhi?", a: "Yes, for genuine insight into Sikh faith and community practice, distinct from the city's Hindu temples and mosques." },
        ],
      };

    case "is-haunted-monuments-walking-tour-worth-it-delhi":
      return {
        title: "Is the Haunted Monuments Walking Tour Worth It in Delhi?",
        description: "An honest look at the haunted monuments walking tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-haunted-monuments-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Delhi's layered history includes genuine local folklore around several of its lesser-known ruins, and a guide retelling these stories at night gives the city's monuments a distinctly different, more atmospheric angle than a standard daytime heritage walk.",
            tourCard: { slug: "delhi-haunted-monuments-walking-tour", title: "Delhi: Haunted Monuments Walking Tour", description: "A guided walking tour of Delhi's haunted monuments and local folklore.", price: "From $29", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-haunted-monuments-walking-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book an evening slot specifically — the atmosphere and folklore framing depend on doing this after dark, not in daylight.",
          },
        ],
        faqs: [
          { q: "Is the haunted monuments walking tour worth it in Delhi?", a: "Yes, for a genuinely different, more atmospheric angle on the city's history, distinct from a standard daytime heritage walk." },
        ],
      };

    case "is-mehrauli-ruins-tour-worth-it-delhi":
      return {
        title: "Is the Secret and Spooky Ruins of Mehrauli Archaeological Park Tour Worth It?",
        description: "An honest look at the Mehrauli Archaeological Park ruins tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/secret-and-spooky-ruins-of-mehrauli/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mehrauli Archaeological Park holds a genuinely dense cluster of overgrown, lesser-visited ruins spanning centuries, giving a quieter, more exploratory feel than the city's major restored monuments — worth it specifically for travelers who enjoy wandering actual ruins rather than curated historical sites.",
            tourCard: { slug: "secret-and-spooky-ruins-of-mehrauli", title: "Secret and Spooky Ruins of Mehrauli Archaeological Park", description: "A guided tour of the ruins at Mehrauli Archaeological Park.", price: "From $34", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/secret-and-spooky-ruins-of-mehrauli/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear sturdy shoes — the park's uneven, overgrown terrain is genuinely different from the paved pathways at Delhi's major restored monuments.",
          },
        ],
        faqs: [
          { q: "Is the Mehrauli ruins tour worth it in Delhi?", a: "Yes, for travelers who enjoy wandering genuine, lesser-visited ruins rather than curated historical sites." },
        ],
      };

    case "is-connaught-place-heritage-walk-worth-it-delhi":
      return {
        title: "Is the Connaught Place Heritage Walk with Markets Worth It in Delhi?",
        description: "An honest look at the Connaught Place heritage walk with markets in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-connaught-place-heritage-walk-with-markets/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Connaught Place's colonial-era circular colonnades are a genuinely distinct architectural style from Old Delhi's Mughal monuments, and pairing a heritage walk with the area's modern markets and shops shows how the district has evolved into a working commercial hub.",
            tourCard: { slug: "delhi-connaught-place-heritage-walk-with-markets", title: "Delhi: Connaught Place Heritage Walk with Markets", description: "A heritage walking tour of Connaught Place with its markets.", price: "From $32", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-connaught-place-heritage-walk-with-markets/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for New Delhi sightseeing if you want colonial-era architecture without traveling out to Old Delhi's Mughal sites.",
          },
        ],
        faqs: [
          { q: "Is the Connaught Place heritage walk worth it in Delhi?", a: "Yes, for a genuinely distinct colonial-era architectural style, paired with the area's working modern markets." },
        ],
      };

    case "is-northern-ridge-tibetan-colony-walk-worth-it-delhi":
      return {
        title: "Is the Northern Ridge Walk with Tibetan Colony Tour Worth It in Delhi?",
        description: "An honest look at the Northern Ridge walk paired with a Tibetan colony tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-northern-ridge-walk-with-tibetan-colony-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Northern Ridge is a genuinely forested, historically significant area tied to the 1857 uprising, and pairing it with a visit to Delhi's Tibetan colony gives a striking contrast between colonial-era history and a living immigrant community, well outside the city's usual sightseeing circuit.",
            tourCard: { slug: "delhi-northern-ridge-walk-with-tibetan-colony-tour", title: "Delhi: Northern Ridge Walk with Tibetan Colony Tour", description: "A walking tour of the Northern Ridge paired with a visit to Delhi's Tibetan colony.", price: "From $37", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-northern-ridge-walk-with-tibetan-colony-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry for the Tibetan colony portion — the area has genuinely good momos and butter tea worth trying.",
          },
        ],
        faqs: [
          { q: "Is the Northern Ridge and Tibetan colony tour worth it in Delhi?", a: "Yes, for a striking contrast between colonial-era history and a living immigrant community, well outside the usual sightseeing circuit." },
        ],
      };

    case "is-henna-art-workshop-worth-it-delhi":
      return {
        title: "Is the Henna Art Workshop with a Local Artist Worth It in Delhi?",
        description: "An honest look at the henna (mehndi) art workshop with a local artist in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-henna-art-workshop-with-local-artist/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning genuine henna application technique from a local artist is a more hands-on experience than simply getting a design applied, and you leave with both a temporary piece of body art and an actual skill, distinct from the city's other craft workshops.",
            tourCard: { slug: "delhi-henna-art-workshop-with-local-artist", title: "Delhi: Henna Art Workshop with Local Artist", description: "A hands-on henna (mehndi) art workshop with a local artist.", price: "From $42", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-henna-art-workshop-with-local-artist/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Avoid scheduling water activities or showers for several hours afterward, since the henna needs time to set and darken properly.",
          },
        ],
        faqs: [
          { q: "Is the henna art workshop worth it in Delhi?", a: "Yes, for learning a genuine hands-on skill rather than just getting a design applied, distinct from the city's other craft workshops." },
        ],
      };

    case "is-nature-oasis-mudhouse-tour-worth-it-delhi":
      return {
        title: "Is the Hidden-Gem Nature Oasis and Mudhouse Visit Worth It in Delhi?",
        description: "An honest look at the hidden-gem nature oasis and mudhouse visit with lunch in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-hidden-gem-nature-oasis-mudhouse-visit-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Visiting a genuine rural mudhouse and a quieter natural green space gives a side of Delhi most visitors never see, a real contrast to the city's traffic and monument-heavy sightseeing, with lunch included to round out the visit.",
            tourCard: { slug: "delhi-hidden-gem-nature-oasis-mudhouse-visit-with", title: "Delhi: Hidden-Gem Nature Oasis & Mudhouse Visit with Lunch", description: "A visit to a hidden nature oasis and traditional mudhouse with lunch.", price: "From $41", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-hidden-gem-nature-oasis-mudhouse-visit-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for a slower, restorative day between busier monument-heavy sightseeing stops.",
          },
        ],
        faqs: [
          { q: "Is the nature oasis and mudhouse visit worth it in Delhi?", a: "Yes, for a genuine rural contrast to the city's traffic and monuments, with lunch included for a fuller outing." },
        ],
      };

    case "is-kumhar-gram-pottery-village-tour-worth-it-delhi":
      return {
        title: "Is the Kumhar Gram Hidden Pottery Village Tour Worth It in Delhi?",
        description: "An honest look at the Kumhar Gram pottery village tour in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-hidden-pottery-village-treasure-tour-kumhar-/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kumhar Gram is a genuine working potters' colony where entire families practice traditional pottery techniques, giving real craft context well outside the city's usual sightseeing circuit — worth it specifically for travelers interested in traditional Indian ceramics.",
            tourCard: { slug: "delhi-hidden-pottery-village-treasure-tour-kumhar-", title: "Delhi: Hidden Pottery Village Treasure Tour – Kumhar Gram", description: "A tour of the Kumhar Gram working potters' village in Delhi.", price: "From $53", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-hidden-pottery-village-treasure-tour-kumhar-/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask if a hands-on wheel-throwing option is available if you want to try the technique yourself rather than just observe.",
          },
        ],
        faqs: [
          { q: "Is the Kumhar Gram pottery village tour worth it in Delhi?", a: "Yes, for genuine craft context at a real working potters' colony, well outside the city's usual sightseeing circuit." },
        ],
      };

    case "is-textile-trail-artisan-tour-worth-it-delhi":
      return {
        title: "Is the Textile Trail Tour with Artisan Interaction Worth It in Delhi?",
        description: "An honest look at the textile trail tour with artisan interaction in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-textile-trail-tour-with-artisan-interaction/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Meeting actual textile artisans and seeing their techniques firsthand gives genuine insight into India's fabric and weaving traditions, distinct from the city's general shopping tours that focus more on buying than understanding how things are made.",
            tourCard: { slug: "delhi-textile-trail-tour-with-artisan-interaction", title: "Delhi: Textile Trail Tour with Artisan Interaction", description: "A textile trail tour with hands-on artisan interaction in Delhi.", price: "From $51", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-textile-trail-tour-with-artisan-interaction/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask questions directly to the artisans about their techniques — the interaction is the real value here, not just watching from a distance.",
          },
        ],
        faqs: [
          { q: "Is the textile trail tour worth it in Delhi?", a: "Yes, for genuine insight into fabric and weaving traditions directly from artisans, distinct from the city's general shopping tours." },
        ],
      };

    case "is-tarot-card-reading-worth-it-delhi":
      return {
        title: "Is the Tarot Card Reading Experience Worth It in Delhi?",
        description: "An honest look at the tarot card reading experience in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-tarot-card-reading-experience/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuinely novel, low-commitment activity distinct from the city's monument-heavy sightseeing — worth it specifically for travelers curious about the experience itself rather than expecting a literal prediction, treating it as entertainment and reflection rather than fact.",
            tourCard: { slug: "delhi-tarot-card-reading-experience", title: "Delhi: Tarot Card Reading Experience", description: "A tarot card reading experience in Delhi.", price: "From $63", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-tarot-card-reading-experience/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in with genuine curiosity rather than expecting a literal prediction — treat it as an interesting, reflective activity rather than fact.",
          },
        ],
        faqs: [
          { q: "Is the tarot card reading experience worth it in Delhi?", a: "Yes, as a novel, low-commitment activity, specifically for travelers curious about the experience itself rather than a literal prediction." },
        ],
      };

    case "is-art-craft-handicraft-tour-worth-it-delhi":
      return {
        title: "Is the New Delhi Art, Craft and Handicraft Tour Worth It?",
        description: "An honest look at the New Delhi art, craft, and handicraft tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-art-craft-and-handicraft-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bundling multiple art, craft, and handicraft stops into one guided tour gives a broader overview of Delhi's creative traditions than committing to a single workshop, good for travelers who want variety across several crafts in one outing.",
            tourCard: { slug: "new-delhi-art-craft-and-handicraft-tour", title: "New Delhi: Art, Craft and Handicraft Tour", description: "A tour covering multiple art, craft, and handicraft stops in Delhi.", price: "From $68", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-art-craft-and-handicraft-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask which specific crafts are included in advance, since the lineup can vary by operator and availability.",
          },
        ],
        faqs: [
          { q: "Is the art, craft, and handicraft tour worth it in Delhi?", a: "Yes, for a broader overview of several craft traditions in one outing, good for travelers who want variety over depth in a single workshop." },
        ],
      };

    case "is-archeological-sites-tour-worth-it-delhi":
      return {
        title: "Is the Delhi Archeological Sites Tour Worth It?",
        description: "An honest look at the Delhi archeological sites tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-archeological-sites-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A dedicated archeological-sites tour connects several of Delhi's lesser-combined historical ruins in one day, giving a more comprehensive, specialist angle on the city's layered history than the standard Red Fort and Qutub Minar circuit alone.",
            tourCard: { slug: "delhi-archeological-sites-tour", title: "Delhi Archeological Sites Tour", description: "A guided tour of multiple archeological sites across Delhi.", price: "From $80", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-archeological-sites-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A long, genuinely full day — best suited to travelers with a real interest in history rather than a casual sightseeing pace.",
          },
        ],
        faqs: [
          { q: "Is the Delhi archeological sites tour worth it?", a: "Yes, for a more comprehensive, specialist angle on the city's layered history, beyond the standard Red Fort and Qutub Minar circuit." },
        ],
      };

    case "is-old-delhi-photo-tour-worth-it-delhi":
      return {
        title: "Is the Old Delhi Photo Tour Worth It?",
        description: "An honest look at the Old Delhi photo tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A guide who already knows Old Delhi's most photogenic lanes, markets, and light conditions can genuinely save real time compared to wandering and hoping to stumble onto good shots, worth it specifically for travelers who care more about the photos than a deep historical narration.",
            tourCard: { slug: "old-delhi-photo-tour", title: "Old Delhi Photo Tour", description: "A guided photography tour through Old Delhi's most photogenic spots.", price: "From $89", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book an early morning slot if possible — Old Delhi's narrow lanes get both crowded and harshly lit later in the day.",
          },
        ],
        faqs: [
          { q: "Is the Old Delhi photo tour worth it?", a: "Yes, specifically for travelers prioritizing photos over deep historical context, since a knowledgeable guide saves real time finding good shots." },
        ],
      };

    case "is-monkey-safari-walking-tour-worth-it-delhi":
      return {
        title: "Is the Delhi Monkey Safari Guided Walking Tour Worth It?",
        description: "An honest look at the Delhi monkey safari guided walking tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This walking tour frames the city's resident monkey populations as a genuine wildlife-watching activity rather than just an occasional nuisance encounter, worth it specifically for travelers curious about urban wildlife and wanting a quirky, offbeat angle on Delhi beyond its usual monument circuit.",
            tourCard: { slug: "delhi-monkey-safari-guided-walking-tour", title: "Delhi: Monkey Safari guided walking tour", description: "A guided walking tour focused on Delhi's resident monkey populations.", price: "From $26", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep food and loose items out of sight during the walk, since the monkeys are genuinely wild and opportunistic around visitors.",
          },
        ],
        faqs: [
          { q: "Is the Delhi monkey safari walking tour worth it?", a: "Yes, specifically for travelers curious about urban wildlife and wanting a quirky, offbeat angle on the city beyond its usual monuments." },
        ],
      };

    case "is-south-delhi-cycle-tour-worth-it-delhi":
      return {
        title: "Is the South Delhi Cycle Tour of Heritage, Art & Gardens Worth It?",
        description: "An honest look at the South Delhi cycle tour covering heritage, art, and gardens.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering South Delhi's heritage sites, art spaces, and gardens by bike lets you reach more spread-out stops than walking allows, worth it specifically for travelers wanting an active way to see this greener, more spacious side of the city distinct from Old Delhi's dense lanes.",
            tourCard: { slug: "south-delhi-cycle-tour-of-heritage-art-gardens", title: "South Delhi Cycle Tour of Heritage, Art & Gardens", description: "A cycling tour covering South Delhi's heritage sites, art spaces, and gardens.", price: "From $32", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go early in the morning to avoid both the heat and heavier traffic on South Delhi's wider roads.",
          },
        ],
        faqs: [
          { q: "Is the South Delhi cycle tour worth it?", a: "Yes, for travelers wanting an active way to cover South Delhi's spread-out heritage sites, art spaces, and gardens, distinct from Old Delhi's dense walking lanes." },
        ],
      };

    case "is-street-art-walk-chai-worth-it-delhi":
      return {
        title: "Is the Street Art Walk with Chai & Snack Worth It in Delhi?",
        description: "An honest look at the street art walk with chai and a snack in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This short walk pairs Delhi's street art scene with a casual chai and snack stop, worth it specifically for travelers wanting a quick, low-commitment creative activity rather than a full-length heritage or food tour.",
            tourCard: { slug: "street-art-walk-with-chai-snack", title: "Street Art Walk with Chai & Snack", description: "A guided street art walk through Delhi with a chai and snack stop.", price: "From $29", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good short add-on between bigger activities, given its brief duration and casual pace.",
          },
        ],
        faqs: [
          { q: "Is the street art walk with chai worth it in Delhi?", a: "Yes, specifically for travelers wanting a quick, low-commitment creative activity rather than a full-length tour." },
        ],
      };

    case "is-chai-master-class-worth-it-delhi":
      return {
        title: "Is the Chai Master Class in an Indian Family Home Worth It?",
        description: "An honest look at the chai master class held in an Indian family home in Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning to brew proper chai in a real family home rather than a studio kitchen gives a genuinely more personal, domestic setting, worth it specifically for travelers wanting authentic home context alongside a specific, repeatable skill.",
            tourCard: { slug: "chai-master-class-savor-food-in-an-indian-family", title: "Chai Master Class - Savor Food in an Indian Family Home", description: "A chai-making master class held in an Indian family home.", price: "From $29", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/old-delhi-photo-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pay attention to the specific spice ratios taught — this is the detail that's easiest to recreate at home afterward.",
          },
        ],
        faqs: [
          { q: "Is the chai master class worth it in Delhi?", a: "Yes, for a genuinely personal, home-based setting and a specific, repeatable skill, rather than a studio-style cooking class." },
        ],
      };

    case "is-narnaul-skydiving-worth-it-delhi":
      return {
        title: "Is the Narnaul Airstrip Skydiving Adventure Worth It Near Delhi?",
        description: "An honest look at the Narnaul Airstrip skydiving adventure near Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/narnaul-airstrip-skydiving-adventure-near-delhi/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Skydiving over Narnaul's open countryside gives a genuine adrenaline rush unlike anything else near Delhi, worth it for travelers wanting a real extreme-sport experience rather than another heritage site or market walk.",
            tourCard: { slug: "narnaul-airstrip-skydiving-adventure-near-delhi", title: "Narnaul Airstrip: Skydiving Adventure Near Delhi", description: "A skydiving adventure at Narnaul Airstrip near Delhi.", price: "From $670", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/narnaul-airstrip-skydiving-adventure-near-delhi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check weight and health restrictions beforehand, since skydiving operators enforce strict safety limits.",
          },
        ],
        faqs: [
          { q: "Is the Narnaul skydiving adventure worth it near Delhi?", a: "Yes, for travelers wanting a genuine extreme-sport experience, unlike anything else available near the city." },
        ],
      };

    case "is-tungnath-chandrashila-trek-worth-it-delhi":
      return {
        title: "Is the Tungnath Chandrashila Trek Tour Worth It from Delhi?",
        description: "An honest look at the 5-day Tungnath Chandrashila trek tour from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-tungnath-chandrashila-trek-tour-5-dyas/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Tungnath, the world's highest Shiva temple, and the Chandrashila summit beyond it give a genuinely serious Himalayan trekking experience, worth it for travelers with real hiking fitness who want mountain scenery far beyond Delhi's plains.",
            tourCard: { slug: "from-delhi-tungnath-chandrashila-trek-tour-5-dyas", title: "From Delhi: Tungnath Chandrashila Trek Tour -5 Days", description: "A 5-day trek tour to Tungnath and Chandrashila from Delhi.", price: "From $720", duration: "5 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-tungnath-chandrashila-trek-tour-5-dyas/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Train for the altitude and elevation gain beforehand, since this is a genuine multi-day Himalayan trek, not a casual walk.",
          },
        ],
        faqs: [
          { q: "Is the Tungnath Chandrashila trek worth it from Delhi?", a: "Yes, for fit travelers wanting a genuine Himalayan trekking experience, including the world's highest Shiva temple." },
        ],
      };

    case "is-same-day-varanasi-flight-worth-it-delhi":
      return {
        title: "Is the Same Day Varanasi Tour by Flight Worth It from Delhi?",
        description: "An honest look at the same day Varanasi tour by flight with boat ride from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-same-day-varanasi-tour-by-flight-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Flying to Varanasi and back in a single day makes India's holiest city genuinely reachable for travelers without time for an overnight, and a Ganges boat ride captures the city's essential experience in the window available.",
            tourCard: { slug: "from-delhi-same-day-varanasi-tour-by-flight-with", title: "From Delhi: Same Day Varanasi Tour By Flight With Boat Ride", description: "A same-day Varanasi tour by flight with a Ganges boat ride from Delhi.", price: "From $646", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-same-day-varanasi-tour-by-flight-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect a very long, tightly scheduled day — confirm flight times leave enough ground time for the boat ride and ghats.",
          },
        ],
        faqs: [
          { q: "Is the same day Varanasi tour by flight worth it from Delhi?", a: "Yes, for travelers without time for an overnight who still want to experience the Ganges and ghats in one tightly scheduled day." },
        ],
      };

    case "is-rishikesh-yoga-ayurveda-worth-it-delhi":
      return {
        title: "Is the 7-Day Rishikesh Yoga, Ayurveda and Meditation Tour Worth It from Delhi?",
        description: "An honest look at the 7-day Rishikesh yoga, Ayurveda and meditation tour from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-7-day-rishikesh-yoga-ayurveda-and-meditation/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Rishikesh is a genuine global center for yoga and Ayurveda, and a full week there gives real depth to the practice rather than a single staged session, worth it for travelers with real interest in wellness and willing to commit real time to it.",
            tourCard: { slug: "delhi-7-day-rishikesh-yoga-ayurveda-and-meditation", title: "Delhi: 7-Day Rishikesh Yoga, Ayurveda, and Meditation Tour", description: "A 7-day yoga, Ayurveda and meditation tour in Rishikesh from Delhi.", price: "From $782", duration: "7 days", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-7-day-rishikesh-yoga-ayurveda-and-meditation/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with an open schedule and few other plans — the value of this trip is in committing to the full week, not squeezing it between other sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the 7-day Rishikesh yoga and Ayurveda tour worth it from Delhi?", a: "Yes, for travelers with genuine interest in wellness who can commit real time, giving far more depth than a single staged session." },
        ],
      };

    case "is-kashmir-8day-shikara-gulmarg-worth-it-delhi":
      return {
        title: "Is the Delhi to Kashmir 8-Day Tour with Shikara & Gulmarg Worth It?",
        description: "An honest look at the 8-day Delhi to Kashmir tour with shikara boat rides and Gulmarg.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-to-kashmir-8-day-tour-with-shikara-gulmarg/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Eight days covering Kashmir's Dal Lake shikara boat rides and Gulmarg's mountain scenery gives genuine depth to a region most Delhi-based itineraries skip entirely, worth it for travelers with enough time who want a complete Kashmir trip rather than a rushed add-on.",
            tourCard: { slug: "delhi-to-kashmir-8-day-tour-with-shikara-gulmarg", title: "Delhi to Kashmir: 8-Day Tour with Shikara & Gulmarg", description: "An 8-day tour from Delhi to Kashmir covering shikara boat rides and Gulmarg.", price: "From $831", duration: "8 days", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-to-kashmir-8-day-tour-with-shikara-gulmarg/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the season before booking, since Gulmarg's appeal shifts dramatically between snow season and the warmer months.",
          },
        ],
        faqs: [
          { q: "Is the 8-day Delhi to Kashmir tour worth it?", a: "Yes, for travelers with enough time who want a complete Kashmir trip, rather than rushing the region as a quick add-on." },
        ],
      };

    case "is-sultanpur-bird-sanctuary-2day-worth-it-delhi":
      return {
        title: "Is the Sultanpur Bird Sanctuary 2-Day Tour Worth It from Delhi?",
        description: "An honest look at the 2-day Sultanpur Bird Sanctuary tour from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sultanpur-bird-sanctuary-2-day-tour-from-delhi/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sultanpur's wetlands draw genuine migratory bird diversity close enough to Delhi for a short, unhurried 2-day trip, worth it specifically for birdwatchers and nature photographers wanting real time rather than a rushed day visit.",
            tourCard: { slug: "sultanpur-bird-sanctuary-2-day-tour-from-delhi", title: "Sultanpur Bird Sanctuary: 2-Day Tour from Delhi", description: "A 2-day birdwatching tour of Sultanpur Bird Sanctuary from Delhi.", price: "From $390", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sultanpur-bird-sanctuary-2-day-tour-from-delhi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Visit during the winter migratory season for the best bird diversity, since numbers drop sharply outside that window.",
          },
        ],
        faqs: [
          { q: "Is the 2-day Sultanpur Bird Sanctuary tour worth it from Delhi?", a: "Yes, specifically for birdwatchers and nature photographers wanting real unhurried time rather than a rushed day visit." },
        ],
      };

    case "is-kasol-3day-tour-worth-it-delhi":
      return {
        title: "Is the Delhi 3-Day Kasol Tour with Private Transfers Worth It?",
        description: "An honest look at the 3-day Kasol tour with private transfers from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-3-day-kasol-tour-with-private-transfers/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kasol's Parvati Valley mountain scenery and laid-back backpacker atmosphere offer a genuinely different pace from Delhi's monuments, worth it for travelers wanting a few relaxed mountain days with transport handled rather than navigating local buses themselves.",
            tourCard: { slug: "delhi-3-day-kasol-tour-with-private-transfers", title: "Delhi: 3-Day Kasol Tour with Private Transfers", description: "A 3-day tour to Kasol in the Parvati Valley with private transfers from Delhi.", price: "From $365", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-3-day-kasol-tour-with-private-transfers/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack layers even in warmer months, since Kasol's mountain elevation keeps temperatures noticeably cooler than Delhi.",
          },
        ],
        faqs: [
          { q: "Is the 3-day Kasol tour worth it from Delhi?", a: "Yes, for travelers wanting a relaxed mountain pace with transport handled, rather than navigating local buses themselves." },
        ],
      };

    case "is-overnight-bodhgaya-flight-worth-it-delhi":
      return {
        title: "Is the Overnight Bodhgaya Tour with Return Flight Worth It from Delhi?",
        description: "An honest look at the overnight Bodhgaya tour with return flight from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-overnight-bodhgaya-tour-with-return-fli/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Flying to Bodhgaya, the site of Buddha's enlightenment, for an overnight trip makes one of Buddhism's most significant pilgrimage sites genuinely reachable from Delhi without a long overland journey, worth it for travelers with a specific interest in Buddhist heritage.",
            tourCard: { slug: "from-delhi-overnight-bodhgaya-tour-with-return-fli", title: "From Delhi:- Overnight Bodhgaya Tour with Return Flight", description: "An overnight tour to Bodhgaya with return flight from Delhi.", price: "From $496", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-overnight-bodhgaya-tour-with-return-fli/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and respectfully at the Mahabodhi Temple complex, since it remains an active major pilgrimage site.",
          },
        ],
        faqs: [
          { q: "Is the overnight Bodhgaya tour with return flight worth it from Delhi?", a: "Yes, for travelers with a specific interest in Buddhist heritage wanting to reach a major pilgrimage site without a long overland journey." },
        ],
      };

    case "is-ajmer-pushkar-2day-worth-it-delhi":
      return {
        title: "Is the Ajmer and Pushkar 2-Day Tour Worth It from Delhi?",
        description: "An honest look at the 2-day Ajmer and Pushkar tour with car and guide from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-ajmer-and-pushkar-2-day-tour-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ajmer's Sufi shrine and Pushkar's sacred lake and camel-trading heritage give genuine religious and cultural depth beyond Delhi's usual monuments, worth it for travelers wanting a focused 2-day dive into Rajasthan's spiritual side.",
            tourCard: { slug: "from-delhi-ajmer-and-pushkar-2-day-tour-with", title: "From Delhi: Ajmer and Pushkar 2-Day Tour with Car and Guide", description: "A 2-day tour of Ajmer and Pushkar with a private car and guide from Delhi.", price: "From $417", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-ajmer-and-pushkar-2-day-tour-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly for the Ajmer Sharif shrine, since it remains a major active Sufi pilgrimage site.",
          },
        ],
        faqs: [
          { q: "Is the Ajmer and Pushkar 2-day tour worth it from Delhi?", a: "Yes, for travelers wanting genuine religious and cultural depth into Rajasthan's spiritual side, beyond Delhi's usual monuments." },
        ],
      };

    case "is-amritsar-2day-worth-it-delhi":
      return {
        title: "Is the Amritsar 2-Day Tour from Delhi Worth It?",
        description: "An honest look at the 2-day Amritsar tour from Delhi for an immersive experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A 2-day trip to Amritsar gives genuine time to see the Golden Temple properly, including the moving evening ceremony, and witness the dramatic Wagah border ceremony, rather than rushing both into a single exhausting day.",
            tourCard: { slug: "amritsar-2-days-tour-from-delhi-for-immersive", title: "Amritsar: 2 days tour from Delhi for immersive experience", description: "A 2-day immersive tour of Amritsar from Delhi.", price: "From $343", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/amritsar-2-days-tour-from-delhi-for-immersive/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Visit the Golden Temple in the evening if possible, since the illuminated temple and the Palki Sahib ceremony are genuinely special at that hour.",
          },
        ],
        faqs: [
          { q: "Is the 2-day Amritsar tour worth it from Delhi?", a: "Yes, for travelers wanting real time to properly experience the Golden Temple and the Wagah border ceremony, rather than rushing both in one day." },
        ],
      };

    case "is-mussoorie-3day-worth-it-delhi":
      return {
        title: "Is the 3-Day Mussoorie Hills and Waterfalls Tour Worth It from Delhi?",
        description: "An honest look at the 3-day Mussoorie hills and waterfalls tour from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-3-day-mussoorie-hills-and-waterfalls-to/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mussoorie's hill-station scenery and waterfalls give a genuine escape from Delhi's heat and city sightseeing, and 3 days allows real time to properly explore the mountain town rather than rushing through on a day trip.",
            tourCard: { slug: "from-delhi-3-day-mussoorie-hills-and-waterfalls-to", title: "From Delhi: 3-Day Mussoorie Hills and Waterfalls Tour", description: "A 3-day tour of Mussoorie's hills and waterfalls from Delhi.", price: "From $334", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-3-day-mussoorie-hills-and-waterfalls-to/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack layers even in summer, since Mussoorie's hill-station elevation keeps it noticeably cooler than Delhi.",
          },
        ],
        faqs: [
          { q: "Is the 3-day Mussoorie hills and waterfalls tour worth it from Delhi?", a: "Yes, for travelers wanting a genuine escape from Delhi's heat with real time to explore the mountain town, rather than a rushed day trip." },
        ],
      };

    case "is-khajuraho-orchha-gwalior-jhansi-worth-it-delhi":
      return {
        title: "Is the 5-Day Trip to Khajuraho, Orchha, Gwalior & Jhansi Worth It?",
        description: "An honest look at the 5-day trip covering Khajuraho, Orchha, Gwalior, and Jhansi from Delhi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/5-day-trip-to-khajuraho-orchha-gwalior-jhansi/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Khajuraho's famous carved temples, Orchha's riverside cenotaphs, Gwalior's hilltop fort, and Jhansi's history combine into a genuinely rich 5-day circuit through central India that most Delhi-based itineraries skip entirely.",
            tourCard: { slug: "5-day-trip-to-khajuraho-orchha-gwalior-jhansi", title: "5-Day Trip to Khajuraho, Orchha, Gwalior & Jhansi from Delhi", description: "A 5-day tour covering Khajuraho, Orchha, Gwalior, and Jhansi.", price: "From $265", duration: "5 days", image: "https://images.asiabylocals.com/asiabylocals/tours/5-day-trip-to-khajuraho-orchha-gwalior-jhansi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Allow genuine time at Khajuraho's temple complex, since the intricate carvings reward slow, close viewing rather than a quick walkthrough.",
          },
        ],
        faqs: [
          { q: "Is the 5-day Khajuraho, Orchha, Gwalior and Jhansi trip worth it?", a: "Yes, for travelers wanting a genuinely rich central India circuit that most Delhi-based itineraries skip entirely." },
        ],
      };

    case "is-mathura-vrindavan-day-tour-worth-it-delhi":
      return {
        title: "Is the Mathura & Vrindavan Day Tour Worth It from Delhi?",
        description: "An honest look at the Mathura and Vrindavan day tour from Delhi, a pilgrimage circuit tied to Krishna's birthplace and childhood.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mathura and Vrindavan are genuinely significant pilgrimage towns tied to Krishna's birthplace and childhood, with temples and a devotional atmosphere unlike anything in Delhi's own sightseeing, and the day trip is comfortably doable with guide, lunch, and car included.",
            tourCard: { slug: "from-delhi-mathura-vrindavan-day-tour-with-lunch", title: "From Delhi: Mathura & Vrindavan Day Tour with Lunch & Guide", description: "A day tour of Mathura and Vrindavan from Delhi with lunch and a guide included.", price: "From $161", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-mathura-vrindavan-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and be ready for genuinely crowded temples, especially around festival dates tied to Krishna's life.",
          },
        ],
        faqs: [
          { q: "Is the Mathura and Vrindavan day tour worth it from Delhi?", a: "Yes, for a genuinely significant pilgrimage experience tied to Krishna's birthplace, comfortably doable as a day trip with guide and lunch included." },
        ],
      };

    case "is-char-dham-yatra-worth-it-delhi":
      return {
        title: "Is the Char Dham Yatra Package Worth It from Delhi?",
        description: "An honest look at the Char Dham Yatra package from Delhi, the pilgrimage circuit to four of Hinduism's most sacred Himalayan shrines.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-char-dham-yatra-package-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Char Dham Yatra visits Yamunotri, Gangotri, Kedarnath, and Badrinath, four of Hinduism's most sacred Himalayan shrines, and this is a genuinely demanding multi-day pilgrimage rather than a sightseeing trip, worth it specifically for travelers undertaking the Yatra itself rather than casual tourists.",
            tourCard: { slug: "from-delhi-char-dham-yatra-package-with", title: "From Delhi: Char Dham Yatra Package with Accommodation", description: "A Char Dham Yatra pilgrimage package from Delhi with accommodation included.", price: "From $239", duration: "Multi-day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-char-dham-yatra-package-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Yatra involves genuine high-altitude trekking and variable mountain weather — check the season and your own fitness before booking.",
          },
        ],
        faqs: [
          { q: "Is the Char Dham Yatra worth it from Delhi?", a: "Yes, specifically for travelers undertaking the pilgrimage itself — it's a genuinely demanding Himalayan journey, not a casual sightseeing trip." },
        ],
      };

    case "is-manali-tour-worth-it-delhi":
      return {
        title: "Is the Manali Tour Package Worth It from Delhi?",
        description: "An honest look at the Delhi to Manali tour package, a classic Himachal hill-station escape from Delhi's heat and traffic.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-delhi-to-manali-tour-package/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Manali's mountain scenery, cooler climate, and adventure activities make it a genuinely popular escape from Delhi, and this package handles the long road journey and accommodation so you can focus on the destination rather than logistics.",
            tourCard: { slug: "from-delhi-delhi-to-manali-tour-package", title: "From Delhi: Delhi to Manali Tour Package", description: "A tour package from Delhi to Manali with transport and accommodation.", price: "From $176", duration: "Multi-day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-delhi-to-manali-tour-package/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Delhi-Manali road journey is genuinely long, so an overnight bus or an early start matters for how fresh you feel on arrival.",
          },
        ],
        faqs: [
          { q: "Is the Manali tour package worth it from Delhi?", a: "Yes, for a genuinely popular mountain escape from Delhi's heat, with the long road journey and accommodation already handled." },
        ],
      };

    case "is-nainital-3day-worth-it-delhi":
      return {
        title: "Is the 3-Day Nainital Tour Worth It from Delhi?",
        description: "An honest look at the 3-day Nainital tour from Delhi, a lake-district hill station in the Kumaon Himalayas.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-3-days-nainital-tour-with-accommodation/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nainital's namesake lake and Kumaon hill scenery give a genuinely different escape from Delhi than the more crowded Himachal hill stations, and 3 days allows real time for boating, viewpoints, and the town itself rather than a rushed overnight stop.",
            tourCard: { slug: "from-delhi-3-days-nainital-tour-with-accommodation", title: "From Delhi: 3 Days Nainital Tour with Accommodation", description: "A 3-day tour of Nainital from Delhi with accommodation included.", price: "From $155", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-3-days-nainital-tour-with-accommodation/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Visit Naini Lake early morning or evening, when the surrounding hills and water are at their most scenic and before the midday crowds arrive.",
          },
        ],
        faqs: [
          { q: "Is the 3-day Nainital tour worth it from Delhi?", a: "Yes, for a genuinely different lake-district escape than Delhi's more crowded Himachal hill-station options, with real time to enjoy the town." },
        ],
      };

    case "is-hisar-rakhigarhi-worth-it-delhi":
      return {
        title: "Is the Hisar & Rakhigarhi Day Trip Worth It from Delhi?",
        description: "An honest look at the Hisar and Rakhigarhi day trip from Delhi, a visit to one of the largest known Indus Valley Civilization sites.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-hisar-rakhigarhi-private-day-trip-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Rakhigarhi is genuinely one of the largest known Indus Valley Civilization sites, older and far less visited than Delhi's usual Mughal-era sightseeing, making this a real find for travelers interested in ancient history rather than another palace or fort.",
            tourCard: { slug: "from-delhi-hisar-rakhigarhi-private-day-trip-with", title: "From Delhi: Hisar & Rakhigarhi Private Day Trip with Guide", description: "A private day trip to Hisar and Rakhigarhi from Delhi with a guide.", price: "From $197", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-hisar-rakhigarhi-private-day-trip-with/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Set expectations correctly — this is an archaeological site rather than a restored monument, so the appeal is historical significance, not visual spectacle.",
          },
        ],
        faqs: [
          { q: "Is the Hisar and Rakhigarhi day trip worth it from Delhi?", a: "Yes, for travelers genuinely interested in ancient history — it's one of the largest known Indus Valley Civilization sites, far less visited than Delhi's usual Mughal-era attractions." },
        ],
      };

    case "is-ayodhya-2day-worth-it-delhi":
      return {
        title: "Is the Ayodhya 2-Day Private Tour Worth It from Delhi?",
        description: "An honest look at the 2-day Ayodhya private tour from Delhi, visiting one of Hinduism's most significant pilgrimage cities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-ayodhya-2-day-private-tour-with-guide-meals/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ayodhya is genuinely one of Hinduism's most significant pilgrimage sites, and 2 days gives real time to properly see the Ram Mandir and surrounding temples without rushing, worth it for travelers wanting a meaningful religious and historical visit rather than a quick pass-through.",
            tourCard: { slug: "delhi-ayodhya-2-day-private-tour-with-guide-meals", title: "Delhi: Ayodhya 2-Day Private Tour with Guide & Meals", description: "A 2-day private tour of Ayodhya from Delhi with a guide and meals included.", price: "From $160", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-ayodhya-2-day-private-tour-with-guide-meals/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuinely large pilgrim crowds, especially around major festival dates — plan temple visits for early morning where possible." },
        ],
        faqs: [
          { q: "Is the Ayodhya 2-day tour worth it from Delhi?", a: "Yes, for travelers wanting a genuinely meaningful visit to one of Hinduism's most significant pilgrimage cities, with real time to see it properly." }
        ],
      };

    case "is-bollywood-dance-class-worth-it-delhi":
      return {
        title: "Is the Bollywood Dance Classes Tour Worth It in Delhi?",
        description: "An honest look at Delhi's Bollywood dance classes tour, a hands-on introduction to India's famous film-dance style.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-bollywood-dance-classes-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning real Bollywood choreography from an instructor gives a genuinely fun, energetic activity distinct from Delhi's usual monument sightseeing, worth it for travelers wanting an active, playful cultural experience rather than another passive tour.",
            tourCard: { slug: "delhi-bollywood-dance-classes-tour", title: "Delhi: Bollywood Dance Classes Tour", description: "A hands-on Bollywood dance class in Delhi.", price: "From $109", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-bollywood-dance-classes-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No dance experience is needed — instructors genuinely build routines simple enough for complete beginners to enjoy." },
        ],
        faqs: [
          { q: "Is the Bollywood dance classes tour worth it in Delhi?", a: "Yes, for a genuinely fun, active cultural experience, a playful break from Delhi's usual monument-focused sightseeing." }
        ],
      };

    case "is-neemrana-fort-worth-it-delhi":
      return {
        title: "Is the Neemrana Fort Day Trip Worth It from Delhi?",
        description: "An honest look at the 15th-century Neemrana Fort day trip from Delhi, with car, guide, and lunch included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-15th-century-neemrana-fort-car-guide-lunch/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Neemrana Fort is a genuinely impressive 15th-century hilltop fortress, now restored as a heritage property, giving real architectural and historical interest that's less crowded than Delhi's major monuments, worth it as an easy half-day escape with car, guide, and lunch handled.",
            tourCard: { slug: "delhi-15th-century-neemrana-fort-car-guide-lunch", title: "Delhi: 15th Century Neemrana Fort - Car, Guide, Lunch", description: "A day trip to the 15th-century Neemrana Fort from Delhi with car, guide, and lunch.", price: "From $108", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-15th-century-neemrana-fort-car-guide-lunch/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Allow time to explore the fort's many levels and terraces — Neemrana's layout genuinely rewards unhurried wandering." },
        ],
        faqs: [
          { q: "Is the Neemrana Fort day trip worth it from Delhi?", a: "Yes, for genuine 15th-century architectural interest with far fewer crowds than Delhi's major monuments, handled as an easy half-day trip." }
        ],
      };

    case "is-vegan-cooking-class-worth-it-delhi":
      return {
        title: "Is the Vegan Cooking Class with a Local Chef Worth It in Delhi?",
        description: "An honest look at Delhi's vegan cooking class with a local chef, a plant-based take on Indian home cooking.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/delhi-vegan-cooking-class-with-local-chef/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This gives genuinely practical, plant-based Indian cooking skills direct from a local chef, worth it specifically for vegan and vegetarian travelers wanting recipes they can actually recreate at home, rather than just eating at restaurants.",
            tourCard: { slug: "delhi-vegan-cooking-class-with-local-chef", title: "Delhi: Vegan Cooking Class with Local Chef", description: "A hands-on vegan cooking class with a local chef in Delhi.", price: "From $100", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/delhi-vegan-cooking-class-with-local-chef/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask the chef for ingredient substitutions used back home — genuinely useful if some spices or produce aren't available where you live." },
        ],
        faqs: [
          { q: "Is the vegan cooking class with a local chef worth it in Delhi?", a: "Yes, for vegan and vegetarian travelers wanting genuinely practical plant-based Indian recipes they can recreate at home." }
        ],
      };

    case "is-elephant-conservation-centre-worth-it-delhi":
      return {
        title: "Is the Elephant Conservation and Care Centre Worth It from Delhi?",
        description: "An honest look at the elephant conservation and care centre day trip from Delhi, an ethical wildlife alternative to elephant riding attractions.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-elephant-conservation-and-care-centre/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This genuinely focuses on elephant rescue and care rather than riding or performance, giving a more ethical wildlife experience, worth it for travelers wanting a real conservation-focused visit rather than an attraction built around elephant entertainment.",
            tourCard: { slug: "from-delhi-elephant-conservation-and-care-centre", title: "From Delhi: Elephant Conservation and Care Centre - Wildlife", description: "A visit to an elephant conservation and care centre from Delhi.", price: "From $115", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-elephant-conservation-and-care-centre/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect observation-focused activities like feeding and bathing rather than riding — that's genuinely the point of an ethical centre." },
        ],
        faqs: [
          { q: "Is the elephant conservation and care centre worth it from Delhi?", a: "Yes, for travelers wanting a genuinely ethical, conservation-focused elephant experience, rather than a riding or performance attraction." }
        ],
      };

    case "is-solo-female-traveler-golden-triangle-worth-it-delhi":
      return {
        title: "Is the Delhi-Agra-Jaipur Tour for Solo Female Travelers Worth It?",
        description: "An honest look at the Golden Triangle tour specifically designed for solo female travelers from Delhi.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if safety and comfort matter more to you than cost — this covers the same Delhi-Agra-Jaipur Golden Triangle route as standard tours, but with logistics, guides, and accommodations specifically vetted for solo female travelers.",
            tourCard: { slug: "from-delhi-delhi-agra-jaipur-tour-for-solo-female", title: "From Delhi: Delhi-Agra-Jaipur Tour for Solo Female Traveler", description: "A Golden Triangle tour covering Delhi, Agra, and Jaipur, designed specifically for solo female travelers.", price: "From $222", duration: "Multi-day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask specifically what safety measures are in place (vetted drivers, women-friendly accommodations) before booking, since this varies by operator.",
          },
        ],
        faqs: [
          { q: "Is the solo female traveler Golden Triangle tour worth it from Delhi?", a: "Yes, for solo female travelers prioritizing vetted safety and comfort over the cheapest standard tour option." },
        ],
      };

    case "is-hidden-art-gallery-tour-worth-it-delhi":
      return {
        title: "Is the Delhi Hidden Art Gallery Tour Worth It?",
        description: "An honest look at Delhi's hidden art gallery tour, covering lesser-known contemporary art spaces.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for art enthusiasts specifically — this tour takes you to genuinely lesser-known contemporary art galleries most tourists never find, a distinct angle from Delhi's usual monument and temple circuit.",
            tourCard: { slug: "delhi-hidden-art-gallery-tour", title: "Delhi: Hidden Art Gallery Tour", description: "A tour of Delhi's lesser-known contemporary art galleries.", price: "From $209", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask your guide about current exhibitions in advance, since gallery shows rotate and what's on view changes month to month.",
          },
        ],
        faqs: [
          { q: "Is the hidden art gallery tour worth it in Delhi?", a: "Yes, for art enthusiasts wanting genuinely lesser-known contemporary galleries beyond the city's usual monument circuit." },
        ],
      };

    case "is-haveli-classical-dance-cuisine-worth-it-delhi":
      return {
        title: "Is the Old Delhi Haveli with Live Classical Dance, Music & Cuisine Worth It?",
        description: "An honest look at Old Delhi's haveli evening featuring live classical dance, music, and traditional cuisine.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely immersive cultural evening rather than a quick dinner show — this takes place inside an actual Old Delhi haveli (historic mansion), combining live classical dance and music with a traditional multi-course meal.",
            tourCard: { slug: "old-delhi-haveli-with-live-classical-dance-music", title: "Old Delhi Haveli with live Classical dance, music & cuisine", description: "An evening in an Old Delhi haveli featuring live classical dance, music, and traditional cuisine.", price: "From $94", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The haveli setting itself is part of the experience, so arrive a little early to take in the historic architecture before the performance starts.",
          },
        ],
        faqs: [
          { q: "Is the Old Delhi haveli evening with classical dance worth it?", a: "Yes, for travelers wanting a genuinely immersive cultural evening in a historic setting, beyond a standard dinner show." },
        ],
      };

    case "is-multi-faith-day-tour-worth-it-delhi":
      return {
        title: "Is the Delhi Private Multi-Faith Day Tour Worth It?",
        description: "An honest look at Delhi's private multi-faith day tour with hotel pickup.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuine sense of Delhi's religious diversity in one day — this tour is specifically structured to cover multiple faiths' places of worship (Hindu, Sikh, Muslim, and more), rather than a single-temple visit.",
            tourCard: { slug: "delhi-private-multi-faith-day-tour-with-hotel", title: "Delhi: Private Multi-Faith Day Tour with Hotel Pickup", description: "A private multi-faith day tour of Delhi with hotel pickup.", price: "From $123", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and bring a head covering, since several of the sites visited will have specific dress requirements.",
          },
        ],
        faqs: [
          { q: "Is the multi-faith day tour worth it in Delhi?", a: "Yes, for travelers wanting a genuine, structured sense of the city's religious diversity in a single day." },
        ],
      };

    case "is-taj-mahal-superfast-train-tour-worth-it-delhi":
      return {
        title: "Is the Taj Mahal Superfast Train Tour Worth It from Delhi?",
        description: "An honest look at the same-day Taj Mahal tour from Delhi via superfast train.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773222484/tours/agra/tours/agra_1773222483490_0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if speed and comfort matter more to you than cost — the superfast train cuts travel time to Agra significantly compared to driving, leaving more actual time at the Taj Mahal itself on a same-day round trip.",
            tourCard: { slug: "taj-mahal-superfast-guided-tour", title: "Book Taj Mahal Train Tour from Delhi", description: "A same-day Taj Mahal tour from Delhi via superfast train.", price: "From $499", duration: "12 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773222484/tours/agra/tours/agra_1773222483490_0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book the earliest available train slot to maximize your actual time at the Taj Mahal before the return journey.",
          },
        ],
        faqs: [
          { q: "Is the Taj Mahal superfast train tour worth it from Delhi?", a: "Yes, for travelers wanting a faster, more comfortable same-day trip to the Taj Mahal than driving." },
        ],
      };

    case "is-taj-mahal-sunrise-tour-worth-it-delhi":
      return {
        title: "Is the Taj Mahal Sunrise Tour Worth It from Delhi?",
        description: "An honest look at the same-day Taj Mahal sunrise tour from Delhi.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773216784/tours/agra/tours/agra_1773216783750_0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if seeing the Taj Mahal at its most photogenic matters to you — sunrise brings cooler temperatures, thinner crowds, and the famous soft light on the white marble that midday visits simply can't match.",
            tourCard: { slug: "taj-mahal-delhi-sunrise-tour", title: "Best Taj Mahal Sunrise Tour Package", description: "A same-day Taj Mahal sunrise tour from Delhi.", price: "From $445", duration: "10 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773216784/tours/agra/tours/agra_1773216783750_0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Expect a genuinely early start — leaving Delhi well before dawn is necessary to catch sunrise at the monument itself.",
          },
        ],
        faqs: [
          { q: "Is the Taj Mahal sunrise tour worth it from Delhi?", a: "Yes, for travelers wanting the Taj Mahal at its most photogenic, with cooler temperatures and thinner crowds than a midday visit." },
        ],
      };

    case "is-same-day-sightseeing-tour-worth-it-delhi":
      return {
        title: "Is the Same Day Delhi Sightseeing Tour Worth It?",
        description: "An honest look at the full-day same-day sightseeing tour covering Delhi's main landmarks.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773221214/tours/delhi/tours/delhi_1773221213580_0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you have just one day in Delhi and want to cover the essentials efficiently — a structured same-day sightseeing tour hits the major historical and architectural landmarks without you having to plan logistics yourself.",
            tourCard: { slug: "delhi-same-day-sightseeing-tour", title: "Same Day Delhi Sightseeing Tour", description: "A full-day same-day sightseeing tour covering Delhi's main landmarks.", price: "From $455", duration: "10 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773221214/tours/delhi/tours/delhi_1773221213580_0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable shoes — a full-day Delhi sightseeing tour involves real walking between and within major sites.",
          },
        ],
        faqs: [
          { q: "Is the same day Delhi sightseeing tour worth it?", a: "Yes, for travelers with just one day in Delhi wanting to cover the city's major landmarks efficiently." },
        ],
      };

    default:
      return null;
  }
}
