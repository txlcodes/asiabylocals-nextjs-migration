// Extra recommendations for best-tours pages that listed only a few tours although the
// city has many (audit of 13 Dec 2026). Facts are a snapshot of the live listings. Picked
// for variety of theme: the catalogue has no ratings or reviews, so none are claimed.
import type { CityInfoData } from './cityInfoContent';

type More = { theme: string; slug: string; title: string; image: string; duration: string; price: number; blurb: string };

const MORE: Record<string, { name: string; picks: More[] }> = {
 "best-tours-in-galle": {
  "name": "Galle",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "from-tangalle-galle-scooter-ride-with-dinner",
    "title": "From Tangalle: Galle scooter ride with Dinner",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1481296/img0/1600.webp",
    "duration": "12 hours",
    "price": 203,
    "blurb": "Explore the Southern Coast of Sri Lanka on a guided scooter tour"
   },
   {
    "theme": "On the water",
    "slug": "hikkaduwagalleahangama-whale-watching-tour-in",
    "title": "Hikkaduwa/Galle/Ahangama: Whale Watching Tour in Mirissa",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1035104/img0/1600.webp",
    "duration": "4 hours",
    "price": 171,
    "blurb": "Feel the thrill of seeing blue whales, sperm whales, and dolphins up close"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "bentota-galle-fort-river-safari-turtle-hatchery",
    "title": "Bentota: Galle Fort, River Safari & Turtle Hatchery",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1423666/img0/1600.webp",
    "duration": "8 hours",
    "price": 169,
    "blurb": "Wander the historic, UNESCO-listed ramparts and streets of Galle Fort"
   },
   {
    "theme": "Hiking and nature",
    "slug": "galle-kanneliya-rainforest-trek-with-lunch-and",
    "title": "Galle: Kanneliya Rainforest Trek with Lunch and Swim",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1300877/img0/1600.webp",
    "duration": "6 hours",
    "price": 166,
    "blurb": "Half-day trip from Galle visiting Kanneliya Rain Forest for walk."
   },
   {
    "theme": "Temples and heritage",
    "slug": "moonstone-mine-tour-with-museum-visit-in-galle",
    "title": "Moonstone Mine Tour with Museum Visit in Galle",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1199232/img0/1600.webp",
    "duration": "8 hours",
    "price": 153,
    "blurb": "Discover the only place in Sri Lanka where natural blue moonstones are found"
   },
   {
    "theme": "Workshops and culture",
    "slug": "galle-culture-weaving-looms-and-coast-in-a-single",
    "title": "Galle: Culture, Weaving Looms and Coast in a Single Day",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1458062/img0/1600.webp",
    "duration": "8 hours",
    "price": 186,
    "blurb": "Discover Galle's rich history and culture on a private guided tour"
   }
  ]
 },
 "best-tours-in-nuwara-eliya": {
  "name": "Nuwara Eliya",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "nuwara-eliya-tea-plucking-tasting-waterfallbeyond",
    "title": "Nuwara Eliya Tea Plucking Tasting& Waterfall–Beyond Ordinary",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1172676/img0/1600.webp",
    "duration": "4 hours",
    "price": 73,
    "blurb": "Half-day trip from Nuwara Eliya visiting Tuk tuk, Damro Tea Factory and Ramboda Falls, Srilanka."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "nuwara-eliya-tea-plantation-jeep-safari-tea-making",
    "title": "Nuwara Eliya Tea Plantation Jeep Safari & Tea Making",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1183617/img0/1600.webp",
    "duration": "7 hours",
    "price": 457,
    "blurb": "Scenic jeep safari through tea plantations with stunning 360° panoramic views"
   },
   {
    "theme": "Hiking and nature",
    "slug": "nuwara-eliya-cloud-forest-hike-with-cliff-views",
    "title": "Nuwara Eliya: Cloud Forest Hike with Cliff Views",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1159370/img0/1600.webp",
    "duration": "6 hours",
    "price": 111,
    "blurb": "Half-day trip from Nuwara Eliya visiting Horton Plains National Park."
   },
   {
    "theme": "Temples and heritage",
    "slug": "from-nuwara-eliyahatton-ramayana-temple-trail-by",
    "title": "From Nuwara Eliya/Hatton: Ramayana Temple Trail by TukTuk",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-384951/img0/1600.webp",
    "duration": "8 hours",
    "price": 162,
    "blurb": "Full-day trip from Nuwara Eliya visiting Tuk tuk, Ramboda and Nuwara Eliya."
   },
   {
    "theme": "City and walking",
    "slug": "city-tour-nuwaraeliya-and-the-central-hills-tea",
    "title": "City Tour Nuwaraeliya and the central Hills & Tea Factory",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1232943/img0/1600.webp",
    "duration": "3 hours",
    "price": 97,
    "blurb": "Savor the taste of fresh strawberries and local dairy products"
   },
   {
    "theme": "Day trips",
    "slug": "ella-day-trip-from-nuwara-eliya-with-a-tea-factory-and-the-nine-arch",
    "title": "Ella Day Trip from Nuwara Eliya with a Tea Factory and the Nine Arch Bridge",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788462695/asiabylocals/tours/nuwara-eliya-ella-day-tour-with-tea-factory-bridge-more/img0.jpg",
    "duration": "9 hours",
    "price": 184,
    "blurb": "A return day trip from Nuwara Eliya down to Ella, taking in a working tea factory, a Buddhist temple, the Nine Arch Bridge, Little Adam's Peak and Ravana Falls."
   }
  ]
 },
 "best-tours-in-negombo": {
  "name": "Negombo",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "negombo-sri-lankan-cooking-class-with-market-visit",
    "title": "Negombo: Sri Lankan Cooking Class with Market Visit",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1276829/img0/1600.webp",
    "duration": "2 hours",
    "price": 102,
    "blurb": "2-hour trip from Negombo visiting Fish Market, Negombo and Negombo."
   },
   {
    "theme": "On the water",
    "slug": "negombo-private-city-lagoon-sunrise-or-sunset",
    "title": "Negombo private city-Lagoon: Sunrise or Sunset Kayaking Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1118247/img0/1600.webp",
    "duration": "3 hours",
    "price": 102,
    "blurb": "Feel the tranquility of the lagoon as you paddle through calm waters"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "bentota-full-day-trip-negombo-madu-river-safari-turtle-hatcher",
    "title": "Bentota Full Day Trip from Negombo with Madu River Safari and Turtle Hatchery",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369148/asiabylocals/tours/from-negombo-bentota-full-day-tour/img0.jpg",
    "duration": "10 hours",
    "price": 156,
    "blurb": "A full day down the south-west coast from Negombo, combining a Madu River mangrove safari, the Kosgoda turtle hatchery and Geoffrey Bawa's Lunuganga estate at Bentota."
   },
   {
    "theme": "Workshops and culture",
    "slug": "negombo-beach-getaway-with-culture-adventure",
    "title": "Negombo: Beach Getaway with Culture & Adventure!",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-844698/img0/1600.webp",
    "duration": "8 hours",
    "price": 134,
    "blurb": "Discover the rich history of Negombo as you explore the Dutch Fort"
   },
   {
    "theme": "City and walking",
    "slug": "negombo-private-city-tour-with-ayurvedic-massage",
    "title": "Negombo: Private City Tour with Ayurvedic Massage & Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1011515/img0/1600.webp",
    "duration": "6 hours",
    "price": 117,
    "blurb": "Sebastian's Church - Sea Street, Sri Singama Kali Amman Kovil and Fish Market, Negombo."
   }
  ]
 },
 "best-tours-in-uluwatu": {
  "name": "Uluwatu",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "south-bali-tour-uluwatu-sunset-beaches-and-seafood-dinner-uluwatu",
    "title": "South Bali Tour: Uluwatu Sunset, Beaches and Seafood Dinner (Uluwatu)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/south-bali-tour-uluwatu-sunset-beaches-and-seafood-dinner-uluwatu/img0/1600.webp",
    "duration": "10 hours",
    "price": 82,
    "blurb": "Tour in Uluwatu, taking in Turtle Conservation And Education Center, Coffee plantation and Padang Padang Beach."
   },
   {
    "theme": "On the water",
    "slug": "nusa-dua-snorkeling-traditional-boat-and-turtle-conservation-in-uluwatu",
    "title": "Nusa Dua: Snorkeling, Traditional Boat and Turtle Conservation in Uluwatu",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/nusa-dua-snorkeling-traditional-boat-and-turtle-conservation-in-uluwatu/img0/1600.webp",
    "duration": "5 hours",
    "price": 76,
    "blurb": "Tour in Uluwatu, taking in Nusa Dua and Speedboat."
   },
   {
    "theme": "Hiking and nature",
    "slug": "gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu",
    "title": "GWK Park, Dreamland Beach, and Melasti Sunset Kecak Tour in Uluwatu",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu/img0/1600.webp",
    "duration": "10 hours",
    "price": 90,
    "blurb": "Full-day tour in Uluwatu, taking in Garuda Wisnu Kencana Cultural Park, Dreamland Beach and Melasti Beach, Bali."
   },
   {
    "theme": "Temples and heritage",
    "slug": "bali-ultimate-gwk-experience-explore-museum-and-kecak-dance-uluwatu",
    "title": "Bali Ultimate GWK Experience Explore Museum and Kecak Dance (Uluwatu)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/bali-ultimate-gwk-experience-explore-museum-and-kecak-dance-uluwatu/img0/1600.webp",
    "duration": "Full day",
    "price": 114,
    "blurb": "Full-day tour in Uluwatu, including Entrance ticket to Garuda Wisnu Kencana Cultural Park and GWK Museum tour."
   },
   {
    "theme": "Workshops and culture",
    "slug": "uluwatu-silver-jewelry-making-workshop",
    "title": "Uluwatu Silver Jewelry Making Workshop",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-silver-jewelry-making-workshop/img0/1600.webp",
    "duration": "2 hours",
    "price": 57,
    "blurb": "2-hour tour in Uluwatu, including Silversmith instructor and 1-6 grams of silver for 1 jewelry design."
   }
  ]
 },
 "best-tours-in-sapa": {
  "name": "Sapa",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "food-tour-in-sa-pa-sapa",
    "title": "Food tour in Sa Pa (Sapa)",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200977/asiabylocals/tours/food-tour-in-sa-pa-sapa/img0.jpg",
    "duration": "3 hours",
    "price": 78,
    "blurb": "Run by Saigonese Trekking House, booked direct rather than through a reseller."
   },
   {
    "theme": "On the water",
    "slug": "hmong-culture-trek-with-craft-workshop-and-lunch-in-sapa",
    "title": "Hmong Culture Trek with Craft Workshop and Lunch in Sapa",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hmong-culture-trek-with-craft-workshop-and-lunch-in-sapa/img0/1600.webp",
    "duration": "6 hours",
    "price": 74,
    "blurb": "Half-day tour in Sapa, taking in Muong Hoa Valley."
   },
   {
    "theme": "Hiking and nature",
    "slug": "motorbike-adventure-to-love-waterfall-and-villages-in-sapa",
    "title": "Motorbike Adventure to Love Waterfall and Villages in Sapa",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/motorbike-adventure-to-love-waterfall-and-villages-in-sapa/img0/1600.webp",
    "duration": "6 hours",
    "price": 81,
    "blurb": "Half-day tour in Sapa, taking in O Quy Ho Pass, Love Waterfall and Sin Chai Village."
   },
   {
    "theme": "Temples and heritage",
    "slug": "sapa-heritage-church-museum-and-cat-cat-tour-sapa",
    "title": "Sapa Heritage: Church, Museum and Cat Cat Tour (Sapa)",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200777/asiabylocals/tours/sapa-heritage-church-museum-and-cat-cat-tour-sapa/img0.jpg",
    "duration": "3 hours",
    "price": 90,
    "blurb": "3-hour tour in Sapa, taking in Sa Pa Stone Church and Cat Cat Village."
   },
   {
    "theme": "Workshops and culture",
    "slug": "traditional-batik-wax-drawing-workshop-in-ta-van-village-in-sapa",
    "title": "Traditional Batik Wax-Drawing Workshop in Ta Van Village in Sapa",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200769/asiabylocals/tours/traditional-batik-wax-drawing-workshop-in-ta-van-village-in-sapa/img0.jpg",
    "duration": "2 hours",
    "price": 39,
    "blurb": "2-hour tour in Sapa, including Batik Materials: Access to all necessary natural and Fabric Item: 2 pieces of fabric to practice on, which you."
   }
  ]
 },
 "best-tours-in-canggu": {
  "name": "Canggu",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "sanur-cycling-tour-with-market-ritual-and-rice-fields",
    "title": "Sanur Cycling Tour with Market, Ritual and Rice Fields",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sanur-cycling-tour-with-market-ritual-and-rice-fields/img0/1600.webp",
    "duration": "4 hours",
    "price": 68,
    "blurb": "Half-day tour in Canggu, taking in Discova, Sindhu Beach Market and Utamaning Yadnya."
   },
   {
    "theme": "On the water",
    "slug": "canggu-silver-jewelry-class-craft-your-own-silver-piece-canggu",
    "title": "Canggu Silver Jewelry Class - Craft Your Own Silver Piece (Canggu)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/canggu-silver-jewelry-class-craft-your-own-silver-piece-canggu/img0/1600.webp",
    "duration": "2 hours",
    "price": 49,
    "blurb": "2-hour tour in Canggu, taking in Canggu."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "sanur-highlights-and-turtle-conservation-tour-with-lunch",
    "title": "Sanur Highlights and Turtle Conservation Tour with Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sanur-highlights-and-turtle-conservation-tour-with-lunch/img0/1600.webp",
    "duration": "5.5 hours",
    "price": 98,
    "blurb": "Tour in Canggu, taking in Mertasari Beach, Turtle Conservation And Education Center and Bajra Sandhi Monument."
   },
   {
    "theme": "Hiking and nature",
    "slug": "jatiluwih-unesco-bratan-lake-iconic-gate-and-tanah-lot",
    "title": "Jatiluwih UNESCO, Bratan Lake, Iconic Gate and Tanah Lot",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/jatiluwih-unesco-bratan-lake-iconic-gate-and-tanah-lot/img0/1600.webp",
    "duration": "Flexible",
    "price": 41,
    "blurb": "Tour in Canggu, taking in Jatiluwih Rice Terrace, Ulun Danu Bratan Temple and Handara Iconic Gate."
   },
   {
    "theme": "Workshops and culture",
    "slug": "iphone-case-workshop-in-canggu",
    "title": "IPhone Case Workshop in Canggu",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/iphone-case-workshop-in-canggu/img0/1600.webp",
    "duration": "1 hour",
    "price": 53,
    "blurb": "1-hour tour in Canggu, taking in Canggu."
   }
  ]
 },
 "best-tours-in-ella": {
  "name": "Ella",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "ella-tea-factory-ravana-falls-and-sri-lankan-cooking-class-day-tour",
    "title": "Ella Tea Factory, Ravana Falls and Sri Lankan Cooking Class Day Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788462437/asiabylocals/tours/ella-tea-factory-ravana-falls-and-cooking-class-tour/img0.jpg",
    "duration": "8 hours",
    "price": 103,
    "blurb": "A full Ella day built around food and tea: a working factory visit, Little Adam's Peak, the Nine Arch Bridge and Ravana Falls, finishing with a hands-on rice and curry cooking class and lunch."
   },
   {
    "theme": "On the water",
    "slug": "ella-yala-national-park-safari-owl-watching-clay",
    "title": "Ella: Yala National Park Safari, Owl Watching, Clay Craft",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1439912/img0/1600.webp",
    "duration": "15 hours",
    "price": 85,
    "blurb": "Full-day trip from Ella visiting Yala National Park, Tissamaharama and Finish at:."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "ella-diyaluma-falls-yala-wildlife-and-hiriketiya",
    "title": "Ella: Diyaluma Falls, Yala Wildlife, and Hiriketiya Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1158266/img0/1600.webp",
    "duration": "8 hours",
    "price": 110,
    "blurb": "Full-day trip from Ella visiting Diyaluma Falls, Buduruwagala and Yala National Park."
   },
   {
    "theme": "Hiking and nature",
    "slug": "ella-private-sunrise-hike-tea-estate-and",
    "title": "Ella: Private Sunrise Hike, Tea Estate, and Waterfall Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1275254/img0/1600.webp",
    "duration": "8 hours",
    "price": 102,
    "blurb": "Full-day trip from Ella visiting Ella Rock, Nine Arch Bridge and Diyaluma Falls."
   },
   {
    "theme": "Temples and heritage",
    "slug": "ella-adventure-rock-bridge-temple-adams-peak-falls",
    "title": "Ella Adventure: Rock, Bridge, Temple, Adam's Peak & Falls",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1103474/img0/1600.webp",
    "duration": "8 hours",
    "price": 97,
    "blurb": "Feel the refreshing spray of Ravana Falls, one of Sri Lanka's famous waterfalls"
   }
  ]
 },
 "best-tours-in-hakone": {
  "name": "Hakone",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "odawara-castle-samurai-history-and-local-food-walk-in-hakone",
    "title": "Odawara: Castle, Samurai History and Local Food Walk in Hakone",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/odawara-castle-samurai-history-and-local-food-walk-in-hakone/img0/1600.webp",
    "duration": "2.5 hours",
    "price": 240,
    "blurb": "2.5-hour tour in Hakone, including Walking tour of Odawara and Visit to Hotoku Ninomiya Shrine."
   },
   {
    "theme": "Hiking and nature",
    "slug": "introductory-shinrin-yoku-forest-bathing-in-hakone",
    "title": "Introductory Shinrin-yoku Forest Bathing in Hakone",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/introductory-shinrin-yoku-forest-bathing-in-hakone/img0/1600.webp",
    "duration": "2 hours",
    "price": 264,
    "blurb": "2-hour tour in Hakone, including Professional shinrin-yoku facilitator and Mats for the session."
   },
   {
    "theme": "Temples and heritage",
    "slug": "hakone-shrine-atami-beach-and-bay-firework-night",
    "title": "Hakone Shrine, Atami Beach and Bay Firework Night",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hakone-shrine-atami-beach-and-bay-firework-night/img0/1600.webp",
    "duration": "11 hours",
    "price": 70,
    "blurb": "Full-day tour in Hakone, taking in Hakone Shrine, Atami Sun Beach and 5-1 Ginzachō."
   },
   {
    "theme": "Workshops and culture",
    "slug": "hakone-yosegi-zaiku-marquetry-workshop",
    "title": "Yosegi Zaiku Marquetry Workshop in Hakone: Make Your Own Inlaid Woodwork",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270678/asiabylocals/tours/hakone-yosegi-zaiku-marquetry-craft-workshop/img0.jpg",
    "duration": "2.5 hours",
    "price": 159,
    "blurb": "A two and a half hour visit to a working marquetry studio in the Hakone hills, where you learn how yosegi zaiku is built from coloured woods and make a piece to take home."
   },
   {
    "theme": "City and walking",
    "slug": "refreshing-valley-walk-half-day-tour-in-hakone",
    "title": "Refreshing Valley Walk Half Day Tour in Hakone",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/refreshing-valley-walk-half-day-tour-in-hakone/img0/1600.webp",
    "duration": "3.5 hours",
    "price": 329,
    "blurb": "Half-day tour in Hakone, taking in Local café."
   },
   {
    "theme": "Day trips",
    "slug": "kamakura-hakone-private-day-tour-from-tokyo",
    "title": "Kamakura and Hakone in One Day: Private Tour from Tokyo with a Driver-Guide",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270664/asiabylocals/tours/hakone-kamakura-private-day-trip-from-tokyo/img0.png",
    "duration": "10 hours",
    "price": 444,
    "blurb": "A private, door-to-door day pairing the temple town of Kamakura with the volcanic caldera of Hakone, driven by an English-speaking driver-guide from your Tokyo hotel."
   }
  ]
 },
 "best-tours-in-mount-fuji": {
  "name": "Mount Fuji",
  "picks": [
   {
    "theme": "On the water",
    "slug": "hakone-and-mount-fuji-day-trip-with-boat-ride",
    "title": "Hakone and Mount Fuji Day Trip with Boat Ride",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hakone-and-mount-fuji-day-trip-with-boat-ride/img0/1600.webp",
    "duration": "10 hours",
    "price": 97,
    "blurb": "Full-day tour in Mount Fuji, taking in Hakone Shrine, Gotemba Premium Outlets and Oshino Hakkai."
   },
   {
    "theme": "Hiking and nature",
    "slug": "mt-fuji-scenic-day-trip-lake-ashi-volcanic-cable-car-shrine-mount-fuji",
    "title": "Mt. Fuji Scenic Day Trip: Lake Ashi, Volcanic Cable Car, Shrine (Mount Fuji)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-scenic-day-trip-lake-ashi-volcanic-cable-car-shrine-mount-fuji/img0/1600.webp",
    "duration": "10 hours",
    "price": 102,
    "blurb": "Full-day tour in Mount Fuji, taking in Hakone Shrine, Peace Torii and Hakone Ropeway."
   },
   {
    "theme": "Temples and heritage",
    "slug": "tokyo-to-kamakura-day-trip-mt-fuji-temples-coast-and-culture-mount-fuji",
    "title": "Tokyo to Kamakura Day Trip Mt Fuji, Temples, Coast and Culture (Mount Fuji)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/tokyo-to-kamakura-day-trip-mt-fuji-temples-coast-and-culture-mount-fuji/img0/1600.webp",
    "duration": "10 hours",
    "price": 83,
    "blurb": "Full-day tour in Mount Fuji, taking in Kotoku-in, Hase Station and Enoshima Island."
   },
   {
    "theme": "City and walking",
    "slug": "mt-fuji-cycling-and-hidden-gems-small-group-tour",
    "title": "Mt. Fuji Cycling and Hidden Gems Small Group Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-cycling-and-hidden-gems-small-group-tour/img0/1600.webp",
    "duration": "10 hours",
    "price": 244,
    "blurb": "Full-day tour in Mount Fuji, taking in Lake Yamanaka, LAWSON Kawaguchiko Station and Oishi Park."
   },
   {
    "theme": "Day trips",
    "slug": "mt-fuji-and-hakone-ropeway-small-group-day-tour-from-tokyo-mount-fuji",
    "title": "Mt. Fuji and Hakone Ropeway Small Group Day Tour from Tokyo (Mount Fuji)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-hakone-ropeway-small-group-day-tour-from-tokyo-mount-fuji/img0/1600.webp",
    "duration": "10 hours",
    "price": 92,
    "blurb": "Full-day tour in Mount Fuji, taking in Hikawa Clock Shop, Hakone Tozan Cable Car Sōunzan Station and Owakudani."
   },
   {
    "theme": "On the water",
    "slug": "mt-fuji-hakone-enoshima-tour-optional-ropeway-lake-ashi-boat-mount-fuji",
    "title": "Mt Fuji Hakone/Enoshima Tour:Optional Ropeway/Lake Ashi Boat (Mount Fuji)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-hakone-enoshima-tour-optional-ropeway-lake-ashi-boat-mount-fuji/img0/1600.webp",
    "duration": "10 hours",
    "price": 121,
    "blurb": "Full-day tour in Mount Fuji, taking in Hakone Shrine, Owakudani and Enoshima Island."
   }
  ]
 },
 "best-tours-in-sapporo": {
  "name": "Sapporo",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "biei-local-food-christmas-tree-furano-photogenic-tour-sapporo",
    "title": "Biei local food, Christmas tree, Furano Photogenic Tour (Sapporo)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/biei-local-food-christmas-tree-furano-photogenic-tour-sapporo/img0/1600.webp",
    "duration": "10 hours",
    "price": 76,
    "blurb": "Full-day tour in Sapporo, including Day tour and Japanese guide."
   },
   {
    "theme": "On the water",
    "slug": "muroran-shukutsu-port-shore-excursion-for-cruise-guests-in-sapporo",
    "title": "Muroran Shukutsu Port: Shore Excursion for Cruise Guests in Sapporo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/muroran-shukutsu-port-shore-excursion-for-cruise-guests-in-sapporo/img0/1600.webp",
    "duration": "8 hours",
    "price": 124,
    "blurb": "Full-day tour in Sapporo, including Round-trip transportation for the entire tour and English/Japanese speaking guide."
   },
   {
    "theme": "Hiking and nature",
    "slug": "jozankei-hoheikyo-and-lake-toya-small-group-tour-in-sapporo",
    "title": "Jozankei, Hoheikyo and Lake Toya Small-Group Tour in Sapporo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/jozankei-hoheikyo-and-lake-toya-small-group-tour-in-sapporo/img0/1600.webp",
    "duration": "10 hours",
    "price": 106,
    "blurb": "Full-day tour in Sapporo, taking in Jozankei, Japan, Jozankei Futami Park and Lake Toya Hot Spring."
   },
   {
    "theme": "Temples and heritage",
    "slug": "hokkaido-shrine-guided-tour-and-local-sweets-in-sapporo",
    "title": "Hokkaido Shrine Guided Tour and Local Sweets in Sapporo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hokkaido-shrine-guided-tour-and-local-sweets-in-sapporo/img0/1600.webp",
    "duration": "1 hour",
    "price": 79,
    "blurb": "1-hour tour in Sapporo, taking in Hokkaido Jingu."
   },
   {
    "theme": "Workshops and culture",
    "slug": "ramen-making-class-in-sapporo",
    "title": "Ramen-Making Class in Sapporo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ramen-making-class-in-sapporo/img0/1600.webp",
    "duration": "1.5 hours",
    "price": 99,
    "blurb": "1.5-hour tour in Sapporo, including Ramen making experience and Ingredients for ramen."
   }
  ]
 },
 "best-tours-in-jeddah": {
  "name": "Jeddah",
  "picks": [
   {
    "theme": "On the water",
    "slug": "jeddah-red-sea-speedboat-tour-with-captain",
    "title": "Jeddah: Red Sea Speedboat Tour with Captain",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d73061814c1017d0a00f96bc2033b67535408bf5ba1a1acc6a8e7e1c1fbb49b.jpg",
    "duration": "40 minutes",
    "price": 332,
    "blurb": "0.666667-hour trip from Jeddah visiting Jeddah Corniche and Al Rahmah Mosque."
   },
   {
    "theme": "Hiking and nature",
    "slug": "jeddah-moon-mountain-guided-hiking-tour-with",
    "title": "Jeddah: Moon Mountain Guided Hiking Tour with Snacks",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/079dc3f54799dcc007322973c37732ca0c5fa63bc1d197e0202fdbc8ff9f0e78.jpeg",
    "duration": "4.5 hours",
    "price": 156,
    "blurb": "Discover the natural beauty of Moon Mountain on a guided hike"
   },
   {
    "theme": "Temples and heritage",
    "slug": "jeddah-private-heritage-modern-city-red-sea-tour",
    "title": "Jeddah: Private Heritage, Modern City & Red Sea Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/353811d27f377698d34583e61d00f31e7eb721212f77522c673d39908472d0d1.jpeg",
    "duration": "5 hours",
    "price": 320,
    "blurb": "Half-day trip from Jeddah visiting Historic Jeddah, Jeddah Corniche Circuit and Al Rahma Mosque."
   },
   {
    "theme": "City and walking",
    "slug": "jeddah-al-balad-old-town-historical-city-guided",
    "title": "Jeddah: Al-Balad Old Town Historical City Guided Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ec3a09f6ff58eef5735571a4a5d70d04f5dbc12fbba7d97ef9c464b9c4da6e69.jpg",
    "duration": "4 hours",
    "price": 362,
    "blurb": "Half-day trip from Jeddah visiting Al-Balad for break time, free time."
   }
  ]
 },
 "best-tours-in-vientiane": {
  "name": "Vientiane",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "buddha-park-private-tuk-tuk-tour-lao-coffee",
    "title": "Buddha Park: Private Tuk-Tuk Tour & Lao Coffee Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5898a5f93a81980ab54a9b781d6fc4482bd843646443e9351eb2dcb6ccefbb33.jpeg",
    "duration": "6 hours",
    "price": 129,
    "blurb": "Half-day trip from Vientiane visiting Tuk tuk, Sinouk Coffee Pavilion and Garden and Tuk tuk."
   },
   {
    "theme": "On the water",
    "slug": "vientiane-ziplining-full-day-tour",
    "title": "Laos: Full-Day Go-Karting, Jungle Ziplining & Kayaking",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35bb15aac6f6850cd83174c04df556d78a25b5f834c63b3bdeef7335a3750703.jpg",
    "duration": "1 day",
    "price": 141,
    "blurb": "Full-day trip from Vientiane visiting Tuk tuk."
   },
   {
    "theme": "Hiking and nature",
    "slug": "vang-vieng-day-tour-of-caves-scenic-treks-village",
    "title": "Vang Vieng: Day Tour of Caves, Scenic Treks & Village Life",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4ca78719d318b30241547d564631ca5d20529bcfb1d687d803286eab05dc7039.jpg",
    "duration": "6 hours",
    "price": 156,
    "blurb": "Explore the Elephant Cave and see its ancient Buddha statues"
   },
   {
    "theme": "Temples and heritage",
    "slug": "vientiane-five-temple-walking-tour-of-buddhist-art",
    "title": "Vientiane: Five-Temple Walking Tour of Buddhist Art",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29c0bc865c6967cda5ceee97de4747a899ea8306e67d4ef5dfbb29cabd41d04d.jpg",
    "duration": "1.5 hours",
    "price": 104,
    "blurb": "Immerse yourself in the beauty of local art, architecture, and heritage"
   }
  ]
 },
 "best-tours-in-nagoya": {
  "name": "Nagoya",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "5-seasonal-traditional-japanese-cooking-class-in-nagoya",
    "title": "5 seasonal traditional Japanese Cooking Class in Nagoya",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/5-seasonal-traditional-japanese-cooking-class-in-nagoya/img0/1600.webp",
    "duration": "2 hours",
    "price": 113,
    "blurb": "2-hour tour in Nagoya, including Cooking class with 5 seasonal Japanese dishes and Matcha tea."
   },
   {
    "theme": "On the water",
    "slug": "nagoya-round-trip-ise-shrine-mikimoto-pearl-island-or-toba-aquarium-by-local-operator",
    "title": "Nagoya Round Trip, Ise Shrine, Mikimoto Pearl Island or Toba Aquarium by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/nagoya-round-trip-ise-shrine-mikimoto-pearl-island-or-toba-aquarium-by-local-operator/img0/1600.webp",
    "duration": "10 hours",
    "price": 83,
    "blurb": "Full-day tour in Nagoya, including Visit to Ise Grand Shrine and Visit to Mikimoto Pearl Island or Toba Aquarium."
   },
   {
    "theme": "Hiking and nature",
    "slug": "kappa-bridge-full-day-tour",
    "title": "Kamikochi Alpine Hiking & Photography Day Trip from Nagoya",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194147/asiabylocals/tours/nagoya-from-nagoya-kamikochi-hiking-photography-day-tour/img0.jpg",
    "duration": "11 hours",
    "price": 99,
    "blurb": "A full-day hiking and photography escape from Nagoya into the highland valley of Kamikochi."
   },
   {
    "theme": "Temples and heritage",
    "slug": "tokugawa-art-museum-guided-tour",
    "title": "Tokugawa Art Museum Guided Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/tokugawa-art-museum-guided-tour/img0/1600.webp",
    "duration": "3 hours",
    "price": 112,
    "blurb": "3-hour tour in Nagoya, taking in The Tokugawa Art Museum."
   }
  ]
 },
 "best-tours-in-nara": {
  "name": "Nara",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "craft-beer-sake-and-food-walking-tour-in-nara",
    "title": "Craft Beer, Sake, and Food Walking Tour in Nara",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/craft-beer-sake-and-food-walking-tour-in-nara/img0/1600.webp",
    "duration": "3.5 hours",
    "price": 124,
    "blurb": "Run by Japan Tour Adventure, booked direct rather than through a reseller."
   },
   {
    "theme": "On the water",
    "slug": "nara-takayama-tea-whisk-craft-and-tea-culture-experience-by-local-operator",
    "title": "Nara Takayama Tea Whisk Craft and Tea Culture Experience by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/nara-takayama-tea-whisk-craft-and-tea-culture-experience-by-local-operator/img0/1600.webp",
    "duration": "2.5 hours",
    "price": 427,
    "blurb": "Run by DeepExperience, Inc., booked direct rather than through a reseller."
   },
   {
    "theme": "Hiking and nature",
    "slug": "discover-a-giant-stone-buddha-in-the-forest-hills-in-nara",
    "title": "Discover a Giant Stone Buddha in the Forest Hills in Nara",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/discover-a-giant-stone-buddha-in-the-forest-hills-in-nara/img0/1600.webp",
    "duration": "1.5 hours",
    "price": 117,
    "blurb": "1.5-hour tour in Nara, including Guided tour of Tsubosaka-dera temple and Visit to the colossal stone Buddha."
   },
   {
    "theme": "Temples and heritage",
    "slug": "old-town-alleys-temple-culture-and-fresh-mochi-in-nara",
    "title": "Old Town Alleys, Temple Culture and Fresh Mochi in Nara",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/old-town-alleys-temple-culture-and-fresh-mochi-in-nara/img0/1600.webp",
    "duration": "1.5 hours",
    "price": 123,
    "blurb": "1.5-hour tour in Nara, including English-speaking guide and Gangoji Temple admission fee."
   }
  ]
 },
 "best-tours-in-colombo": {
  "name": "Colombo",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "colombo-bowling-dinner-at-lotus-tower",
    "title": "Colombo: Bowling + Dinner at Lotus Tower",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1475648/img0/1600.webp",
    "duration": "4 hours",
    "price": 168,
    "blurb": "Enjoy a fun-filled bowling session at One Galle Face in Colombo"
   },
   {
    "theme": "On the water",
    "slug": "sunset-cruise-in-colombo",
    "title": "Sunset Cruise in Colombo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1102596/img0/1600.webp",
    "duration": "3 hours",
    "price": 166,
    "blurb": "Admire Colombo's skyline on a sunset cruise"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "private-sigiriya-safari-village-tour",
    "title": "Private Sigiriya, Safari & Village Tour: Colombo/Kandy/South",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1383901/img0/1600.webp",
    "duration": "12 hours",
    "price": 162,
    "blurb": "Full-day trip from Colombo visiting Sigiriya Fortress and Hiriwadunna."
   },
   {
    "theme": "Hiking and nature",
    "slug": "gampaha-forest-atv-adventure-ride",
    "title": "Gampaha Forest ATV Adventure Ride",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368921/asiabylocals/tours/atv-tour-in-gampaha/img0.jpg",
    "duration": "1.5 hours",
    "price": 153,
    "blurb": "A ninety-minute guided ATV ride through fifty acres of forest terrain at Gampaha, an easy half-day escape from Colombo for anyone who wants mud rather than monuments."
   }
  ]
 },
 "best-tours-in-beirut": {
  "name": "Beirut",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "sumac-stone-a-bourj-hammoud-food-walk",
    "title": "Sumac & Stone: A Bourj Hammoud Food Walk",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7d4304689f10d19de3f75e7c0c9e5b7799153c26ae723a80a2c4bfa47d6a0531.jpeg",
    "duration": "6 hours",
    "price": 156,
    "blurb": "Discover the vibrant heart of Beirut’s Armenian quarter"
   },
   {
    "theme": "Hiking and nature",
    "slug": "beyond-chouf-mountains-hidden-gems-mountains-day",
    "title": "BEYOND CHOUF mountains - Hidden Gems Mountains Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/090253ba8ee7c3a5f4afe1c6a10439fafd591917ad7031d830f790ff7bf6d303.jpeg",
    "duration": "8 hours",
    "price": 325,
    "blurb": "The Chouf Cedar Reserve offers ancient trees, scenic trails, and stunning views"
   },
   {
    "theme": "City and walking",
    "slug": "beirut-walking-tour",
    "title": "Beirut Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd18f410b2617b766374ccd14a9b1c9e71bf8fcbada6aa9990966e004ef6a016.jpeg",
    "duration": "8 hours",
    "price": 221,
    "blurb": "Full-day trip from Beirut visiting Beirut and Finish at:."
   }
  ]
 },
 "best-tours-in-mirissa": {
  "name": "Mirissa",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "mirissa-sri-lankan-village-cooking-class-with",
    "title": "Mirissa: Sri Lankan Village Cooking Class With Clay Pots",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1249689/img0/1600.webp",
    "duration": "3 hours",
    "price": 97,
    "blurb": "Discover the secrets of Sri Lanka’s most beloved dishes in a cooking class"
   },
   {
    "theme": "On the water",
    "slug": "mirissa-scuba-diving-tour-or-lesson-with-extra",
    "title": "Mirissa: Scuba Diving Tour or Lesson with Extra time",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1398759/img0/1600.webp",
    "duration": "1 hour",
    "price": 119,
    "blurb": "1-hour trip from Mirissa visiting Tuk tuk and Mirissa Beach."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "mirissa-deep-sea-fishing-tour-river-safari",
    "title": "Mirissa: Deep Sea Fishing Tour & River Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1208846/img0/1600.webp",
    "duration": "3 hours",
    "price": 85,
    "blurb": "3-hour trip from Mirissa visiting Tuk tuk and Polhena."
   }
  ]
 },
 "best-tours-in-riyadh": {
  "name": "Riyadh",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "riyadh-desert-sunset-camel-ridetea-dinner-kabsa",
    "title": "Riyadh : Desert Sunset (Camel Ride+Tea + Dinner (Kabsa))",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/aafd96432414e7fd997f8ca4aeab65141aa60a876478fc70c61a9797b56263ed.jpg",
    "duration": "6 hours",
    "price": 298,
    "blurb": "From Riyadh, embark on an afternoon/evening adventure in the Riyadh desert"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "riyadh-desert-safari-dune-bashing-atv-camels-and",
    "title": "Riyadh Desert Safari Dune Bashing, ATV, camels and Sandboard",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9607611dba550aef8a6fc47a3764c10c6776526f9013a58307ce90a61ebcfdbb.jpeg",
    "duration": "4 hours",
    "price": 221,
    "blurb": "Half-day trip from Riyadh visiting Jeep / SUV and Red Sand Dunes."
   },
   {
    "theme": "Hiking and nature",
    "slug": "shaqra-ushaiqer-heritage-tour-salt-lake-burudan",
    "title": "Shaqra & Ushaiqer Heritage Tour: Salt Lake & Burudan Oasis",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f0a2062909091b58360e666e86cd68d09d4772bebafb07817a149605a1323c23.png",
    "duration": "12 hours",
    "price": 578,
    "blurb": "Full-day trip from Riyadh visiting Jeep / SUV, Al Qasab Salt Flats and Jeep / SUV."
   }
  ]
 },
 "best-tours-in-kuching": {
  "name": "Kuching",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "nomadic-bites-kuching-food-crawl",
    "title": "Nomadic Bites: Kuching Food Crawl",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1234809/img0/1600.webp",
    "duration": "3 hours",
    "price": 102,
    "blurb": "3-hour trip from Kuching visiting Kuching, Kuching and Kuching."
   },
   {
    "theme": "On the water",
    "slug": "kuching-city-tour-and-sarawak-river-sunset-cruise",
    "title": "Kuching: City Tour and Sarawak River Sunset Cruise",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1292251/img0/1600.webp",
    "duration": "6 hours",
    "price": 345,
    "blurb": "Half-day trip from Kuching visiting Kuching and Kuching."
   },
   {
    "theme": "Hiking and nature",
    "slug": "kuching-sarawak-cultural-village-archaeological",
    "title": "Kuching: Sarawak Cultural Village & Archaeological Park",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/431c86f42db630e9611c38936b364df8f6ddeeae3071b750ac03a264f7a35e56.jpg",
    "duration": "7 hours",
    "price": 324,
    "blurb": "Full-day trip from Kuching visiting Santubong, Traditional village and Santubong."
   }
  ]
 },
 "best-tours-in-petra": {
  "name": "Petra",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "petra-jordanian-cooking-class-with-meal",
    "title": "Petra: Jordanian Cooking Class with Meal",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a245cad5c72bb2ff82698281876b0ebdcc9646a922b446ff5cac88eea53cf18.jpg",
    "duration": "1.5 hours",
    "price": 58,
    "blurb": "Savor the flavors of Jordan as you learn to cook traditional dishes"
   },
   {
    "theme": "On the water",
    "slug": "petra-tour-from-aqaba-port-cruise-ship-arava",
    "title": "Petra Tour from Aqaba, Port, Cruise Ship & Arava",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/899bf96dada95e69733667d820f9c41fa561ba9d58ee2557cb9abe36e7a8860e.png",
    "duration": "1 day",
    "price": 189,
    "blurb": "Full-day trip from Petra visiting Petra and Wadi Rum Desert."
   },
   {
    "theme": "Hiking and nature",
    "slug": "petra-mountains-hidden-trails-3-hour-private-utv",
    "title": "Petra Mountains Hidden Trails: 3-Hour Private UTV Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/040c58965132806eaff7320f960f930fb5a5a9f48699bca73d17200204b73675.jpeg",
    "duration": "3 hours",
    "price": 334,
    "blurb": "Feel the thrill of a UTV ride through the rugged landscapes of Petra"
   }
  ]
 },
 "best-tours-in-baghdad": {
  "name": "Baghdad",
  "picks": [
   {
    "theme": "On the water",
    "slug": "discover-iraqs-marshes-boat-ridemasgouf-lunchreed",
    "title": "Discover Iraq’s Marshes: Boat Ride,Masgouf Lunch&Reed Houses",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe0ee729d616740b462c5a0c65c71e3dcd3143960b9c5d7ce7333ec3ee5e38cb.jpeg",
    "duration": "1 day",
    "price": 488,
    "blurb": "Sunset Marsh Tour & Overnight Stay with Traditional Iraqi Cuisine"
   },
   {
    "theme": "Temples and heritage",
    "slug": "from-baghdad-karbala-holy-shrines-guided-day-trip",
    "title": "From Baghdad: Karbala Holy Shrines Guided Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0037d0b6dbb9be11f581cf52e4de51540d85d49f7c6ae2ee8d2e6c409b63ccca.jpeg",
    "duration": "9 hours",
    "price": 390,
    "blurb": "Aoun AS, Al Hur Shrine and Holy Shrine Of Imam Hossain."
   },
   {
    "theme": "Workshops and culture",
    "slug": "baghdad-historical-culture-tour",
    "title": "Baghdad historical & culture tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/709481f265446678d4d92837de36791680780da878db3accfd758adfe18e0a83.jpg",
    "duration": "10 hours",
    "price": 260,
    "blurb": "Discover Baghdad with a local expert guide"
   }
  ]
 },
 "best-tours-in-kutaisi": {
  "name": "Kutaisi",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "from-kutaisi-batumi-tour-food-masterclass-beach",
    "title": "From Kutaisi: Batumi tour, Food Masterclass & Beach Time",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79f95df5a4837d76aa74d94dca4b439ef0a691353c3a7bb22c69b83729c1302a.jpg",
    "duration": "10 hours",
    "price": 88,
    "blurb": "Full-day trip from Kutaisi visiting Batumi Botanical Garden, Local restaurant and Ali & Nino Statue."
   },
   {
    "theme": "On the water",
    "slug": "kutaisi-rioni-river-rafting-tour-with-instructor",
    "title": "Kutaisi: Rioni River Rafting Tour with Instructor",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/771cca67f0e2d2cd816d323a5091949623e4f578d28e4730ae6fcb549796345f.jpg",
    "duration": "30 minutes",
    "price": 179,
    "blurb": "Experience the thrill of rafting on the Rioni River in Kutaisi"
   },
   {
    "theme": "Hiking and nature",
    "slug": "tskhaltubo-prometheus-cave-martvili-canyon-kaghu",
    "title": "Tskhaltubo, Prometheus Cave, Martvili Canyon, Kaghu Waterfall",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e6a51030035d6494e7a881251db66093fdfc721cee5b2fb971b0dd06319e2a46.jpeg",
    "duration": "8 hours",
    "price": 87,
    "blurb": "Explore Tskaltubo Resort and its unique architecture"
   }
  ]
 },
 "best-tours-in-nizwa": {
  "name": "Nizwa",
  "picks": [
   {
    "theme": "Hiking and nature",
    "slug": "guided-mountain-tour-sayq-plateau-descent-through",
    "title": "Guided mountain tour: Sayq Plateau & descent through the Wadi Muaydin",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1403262e7e0af3c8e091c6a9a719f22620a99b9912ef5a648b9784a3f8773b9.jpg",
    "duration": "5.5 hours",
    "price": 205,
    "blurb": "Visit the mountain village of Masairat A'Rawgeh and its gardens."
   },
   {
    "theme": "Temples and heritage",
    "slug": "nizwa-souq-fort-oman-across-ages-museum-day-trip",
    "title": "Nizwa: Souq, Fort, Oman Across Ages Museum Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d20872cf0d64306f982cbc985a53b1c45d8ab492f8ad12a25e005b3b505e3fcf.jpg",
    "duration": "8 hours",
    "price": 494,
    "blurb": "Full-day trip from Nizwa visiting Jeep / SUV, Nizwa Souq and Nizwa Fort."
   },
   {
    "theme": "City and walking",
    "slug": "nizwa-jebel-shams-balcony-walk-and-via-ferrata",
    "title": "Nizwa: Jebel Shams Balcony Walk and Via Ferrata Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/40f844450fdd5a74c56f9b0e192a6cac596ea7991972adc979b88551732a4427.jpg",
    "duration": "8 hours",
    "price": 390,
    "blurb": "Full-day trip from Nizwa visiting Jeep / SUV, Jebel Shams and Jeep / SUV."
   }
  ]
 },
 "best-tours-in-khasab": {
  "name": "Khasab",
  "picks": [
   {
    "theme": "On the water",
    "slug": "khasab-beach-camping-with-full-day-cruise-with",
    "title": "Khasab: Beach Camping with Full Day Cruise with full board",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b42dfb6afb30b78e70d3f895ef4fefee2e199980d96df71cf1ee267ac411313a.jpg",
    "duration": "1 day",
    "price": 202,
    "blurb": "Full-day trip from Khasab visiting Khasab, Speedboat and Khasab."
   },
   {
    "theme": "On the water",
    "slug": "from-khasab-fjords-of-musandam-dhow-cruise-buffet",
    "title": "From Khasab: Fjords of Musandam Dhow Cruise & Buffet Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/63cfc15eb73f6.jpeg",
    "duration": "6 hours",
    "price": 78,
    "blurb": "Enjoy dolphin watching in the waters of Khasab, where playful dolphins are seen"
   }
  ]
 },
 "best-tours-in-pokhara": {
  "name": "Pokhara",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "pokhara-guided-cave-tour-and-food-hunt-with",
    "title": "Pokhara: Guided Cave Tour and Food Hunt with Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e76fe291629c464d5843b16a9cfcc33d5962e9fca40239628d20999a08696052.jpg",
    "duration": "6 hours",
    "price": 150,
    "blurb": "Half-day trip from Pokhara visiting Jeep / SUV, Pokhara Lakeside and Jeep / SUV."
   },
   {
    "theme": "On the water",
    "slug": "pokhara-sunrise-tour-shiva-statue-breakfast-boat",
    "title": "Pokhara Sunrise Tour: Shiva Statue, Breakfast & Boat Ride",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a4a5f7cf8c0ac6a77fd512192f85da10ad2b737de3b3323b46f2be13430cc459.jpg",
    "duration": "5 hours",
    "price": 114,
    "blurb": "Half-day trip from Pokhara visiting Pumdikot Shiva Statue, World Peace Pagoda and World Peace Pagoda."
   },
   {
    "theme": "Hiking and nature",
    "slug": "pokhara-day-hike-to-pritam-deurali-australian",
    "title": "Pokhara: Day Hike to Pritam Deurali & Australian Base Camp",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c68d5489f692068776de13cc8d6019c4e73eee42ed0de82ed549517d3d8ea26f.jpg",
    "duration": "6 hours",
    "price": 130,
    "blurb": "Discover the natural beauty and cultural charm of the Dhampus village"
   }
  ]
 },
 "best-tours-in-batumi": {
  "name": "Batumi",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "batumi-georgian-dubai-extreme-activities-dinner",
    "title": "Batumi: Georgian Dubai, Extreme Activities & Dinner Show",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/11411d7fd682388df654b0ee40b1fb03c4b06c086228306c95ae498818c6e3f7.jpg",
    "duration": "10 hours",
    "price": 169,
    "blurb": "Explore the lush Batumi Botanical Garden and enjoy panoramic views"
   },
   {
    "theme": "On the water",
    "slug": "batumi-exclusive-black-sea-adventure-private-boat",
    "title": "Batumi: Exclusive Black Sea Adventure – Private Boat Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6935d33902933c4ccd61d539a9a4ae99bca55670f606b7fdf14dad498bd1cdb4.png",
    "duration": "30 minutes",
    "price": 220,
    "blurb": "0.5-hour trip from Batumi visiting Batumi for airboat ride."
   },
   {
    "theme": "Hiking and nature",
    "slug": "from-batumi-machakhela-national-park-guided-hike",
    "title": "From Batumi: Machakhela National Park Guided Hike",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f2b7e71312c9430b18a9e8420d9caa3039b0f0dcc6a0fb1efa2ef3ade60a2663.jpeg",
    "duration": "6 hours",
    "price": 151,
    "blurb": "Half-day trip from Batumi visiting Machakhela National Park for hiking."
   }
  ]
 },
 "best-tours-in-mirbat": {
  "name": "Mirbat",
  "picks": [
   {
    "theme": "Wildlife and safari",
    "slug": "salalah-jebel-safari-adventure-day-trip-with-lunch",
    "title": "Salalah: Jebel Safari Adventure Day Trip with Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c3c6afc4a2aac24256f04ea71f8c6bdb5f93f7f645eef0d7aac78fef196f036.jpg",
    "duration": "8 hours",
    "price": 390,
    "blurb": "Full-day trip from Mirbat visiting Al Balid Archeological Site, Taqah Castle and Wadi Darbat."
   },
   {
    "theme": "Hiking and nature",
    "slug": "full-day-khareef-experience-wadi-darbat-salalah",
    "title": "Full-Day Khareef Experience: Wadi Darbat & Salalah Mountains",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/982bf0c34999ab8a4d4843d0ef005dd32fd7adc979aa9073790086d12f383c06.jpg",
    "duration": "7 hours",
    "price": 121,
    "blurb": "Full-day trip from Mirbat visiting Ayn Athum Waterfalls, Tobruk and Taqah."
   },
   {
    "theme": "Day trips",
    "slug": "oman-discovery-full-day-buggy-adventure-from",
    "title": "Oman Discovery – Full Day Buggy Adventure - From Salalah",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7335b18ee445dffbb3b7195233d5a4b0a7304875452c918a3653cad75b762159.jpeg",
    "duration": "6 hours",
    "price": 223,
    "blurb": "Half-day trip from Mirbat visiting Mirbat and Mirbat."
   }
  ]
 },
 "best-tours-in-salalah": {
  "name": "Salalah",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "night-salalah-city-tour-with-dinner-in-local",
    "title": "Night Salalah City Tour With Dinner in Local Restaurant",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/667f41e670dedef2ecbcbac3b09e2562fba43281ced948090495f509299cf4ce.jpeg",
    "duration": "4 hours",
    "price": 117,
    "blurb": "Half-day trip from Salalah visiting Al Hosn Palace, Souq Al hisn and Salalah."
   },
   {
    "theme": "On the water",
    "slug": "salalah-discover-mirbats-snorkeling-paradise",
    "title": "Salalah: Discover Mirbat's Snorkeling Paradise Guided Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b73c69baccf8b2b0184ad8c33ad031e0ab715652438a96c11d8224a1d9619181.jpg",
    "duration": "4 hours",
    "price": 169,
    "blurb": "Discover the underwater world of Eagle Bay on a guided snorkeling tour"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "desert-safari-sunset-sand-bashing-rub-al-khali",
    "title": "Desert Safari, Sunset & Sand Bashing (Rub Al Khali Desert)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/459b1667e46271d6991d73edd15fedfa97a0e30b71042bcef837b86a164cb362.jpeg",
    "duration": "7 hours",
    "price": 234,
    "blurb": "Full-day trip from Salalah visiting Wadi Dawkah and Hidden gem."
   }
  ]
 },
 "best-tours-in-lumbini": {
  "name": "Lumbini",
  "picks": [
   {
    "theme": "Temples and heritage",
    "slug": "lumbini-manadevi-temple-and-monasteries-guided",
    "title": "Lumbini: Manadevi Temple and Monasteries Guided Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cd2b5bc078a6a9bfa399854ba2c98e504c774b984007c2f66500d76307b17d7.jpg",
    "duration": "1 day",
    "price": 180,
    "blurb": "Immerse yourself in the spiritual atmosphere of the Manadevi Temple"
   },
   {
    "theme": "Day trips",
    "slug": "from-lumbini-lumbini-full-day-guided-tour-with",
    "title": "From Lumbini: Lumbini Full-Day Guided Tour with Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/31eeb8552e9393db7505e52ba54a333ee952e8530baf0408aa4d0f8469a1716e.png",
    "duration": "1 day",
    "price": 156,
    "blurb": "Full-day trip from Lumbini visiting Tuk tuk and Lumbini Buddhist Temple."
   },
   {
    "theme": "Temples and heritage",
    "slug": "1-week-buddhist-monastery-retreat-in-lumbini",
    "title": "1-Week Buddhist Monastery Retreat in Lumbini",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cdd95fc22e87254117fc543a9d67dad935853ea78994fcf17e193a1b5c5c968f.jpg",
    "duration": "7 days",
    "price": 2807,
    "blurb": "7-day trip from Lumbini visiting Kathmandu to Lumbini, Monastic Life & Buddhist Practice and Teachings & Sacred Lumbini."
   }
  ]
 },
 "best-tours-in-singapore": {
  "name": "Singapore",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "singaporean-cooking-class-with-a-professional-chef",
    "title": "Singaporean Cooking Class With A Professional Chef",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2107adcbd7dd54a0.png",
    "duration": "3 hours",
    "price": 153,
    "blurb": "Private cooking session with a professional chef in Singapore"
   },
   {
    "theme": "On the water",
    "slug": "gardens-by-the-bay-spectra-boat-tour",
    "title": "Starry Cruise Spectra by boat W Sling & Satay",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e54a2ab80abf5be828fc8ab4c3943a75025469e09600ad4aed9f7efbf0740e15.png",
    "duration": "4 hours",
    "price": 152,
    "blurb": "Half-day trip from Singapore visiting Singapore Flyer, Merlion Park and Lau Pa Sat."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "singapore-night-evening-tour",
    "title": "Half Day City Sightseeing with Night Safari Guided Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/64c51823d4af185d1088d01e6766dfa7440f30c95d3c8640e88c32ffba9fccff.jpg",
    "duration": "8 hours",
    "price": 143,
    "blurb": "Full-day trip from Singapore visiting Suntec City, Merlion Park and Chinatown, Singapore."
   }
  ]
 },
 "best-tours-in-medina": {
  "name": "Medina",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "madinah-four-wells-tour-al-tabbakha-traditional",
    "title": "Madinah: Four Wells Tour & Al-Tabbakha Traditional Market",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2a6c1d450fa122ea23fc988485134797485e6307a4b86e842d122af5907f653.jpg",
    "duration": "4 hours",
    "price": 427,
    "blurb": "Half-day trip from Medina visiting بئر العهن - اليسيرة (Al-Ehn well (Al-Yaseerah, Ghars Well and Well Of Salman AL-Farsi."
   },
   {
    "theme": "Hiking and nature",
    "slug": "medina-uhud-mountain-and-seven-mosques-experience",
    "title": "Medina: Uhud Mountain and Seven Mosques Experience Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/83e5338d72877d5e8811264134e0be32a260cd577377a2db0b7ed3eb764ceddf.jpg",
    "duration": "4 hours",
    "price": 225,
    "blurb": "Visit Uhud Mountain, site of the Battle of Uhud"
   },
   {
    "theme": "Temples and heritage",
    "slug": "guided-madinah-ziyarah-sacred-heritage-half-day",
    "title": "Guided Madinah Ziyarah: Sacred Heritage Half-Day Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4189fd84f8ba6a005545553313351f21419b2068a4c69c159c9dc864e136a197.jpeg",
    "duration": "3 hours",
    "price": 168,
    "blurb": "3-hour trip from Medina visiting Masjed Quba, جبل احد and Masjid AL-Jummah."
   }
  ]
 },
 "best-tours-in-muscat": {
  "name": "Muscat",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "half-day-cultural-tour-barka-markets-al-naman",
    "title": "Half-Day Cultural Tour: Barka Markets & Al Naman Castle",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/be54985167cebda11ffb3667b992b979c0713f7d101a2f2c161975eb91adf026.jpg",
    "duration": "4 hours",
    "price": 302,
    "blurb": "Immerse yourself in the vibrant atmosphere of the Barka Fish Market"
   },
   {
    "theme": "On the water",
    "slug": "muscat-private-sunset-cruise-with-refreshments",
    "title": "Muscat: Private Sunset Cruise with Refreshments",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/27b29a8cf34f90f3c406dcdab6a843a3b8ed5f496ba97a30252fcad08798718f.jpeg",
    "duration": "2 hours",
    "price": 297,
    "blurb": "2-hour trip from Muscat visiting Muscat Governorate for sunset."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "muscat-desert-private-tour",
    "title": "Desert Safari - Private 4WD car",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26d9d14d587cf7496b12b959b8ac4adb69abb18466c6de8471e70f46bf320509.jpg",
    "duration": "5 hours",
    "price": 325,
    "blurb": "Half-day trip from Muscat visiting Jeep / SUV."
   }
  ]
 },
 "best-tours-in-tbilisi": {
  "name": "Tbilisi",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "tbilisi-vip-private-georgian-dinner-folk-show",
    "title": "Tbilisi: VIP Private Georgian Dinner & Folk Show Night",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f40e2767979afd020feaeb48714610ca481bcf6ad2f1d89a5e70ef155b1d7093.jpg",
    "duration": "5 hours",
    "price": 82,
    "blurb": "Private VIP Georgian dinner experience for your group only"
   },
   {
    "theme": "On the water",
    "slug": "tbilisi-old-town-left-bank-walking-tour-with-boat",
    "title": "Tbilisi: Old Town Left Bank Walking Tour with Boat Ride",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/33784b865143045b0b6a81f05bec12fc139ebb88f49443f715e990235e61764e.jpg",
    "duration": "3 hours",
    "price": 88,
    "blurb": "3-hour trip from Tbilisi visiting Metekhi, Tbilisi and Mtkvari River."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "tbilisi-turtle-lake-mtatsminda-park-funicular-tour",
    "title": "Tbilisi: Turtle Lake, Mtatsminda Park, & Funicular Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b1aa39760cda9c27e5f52248b57d2f60700d74c402b286403aee63661e1fbfb5.jpg",
    "duration": "3.5 hours",
    "price": 77,
    "blurb": "Half-day trip from Tbilisi visiting Vake Park, Turtle Lake and Mtatsminda Park."
   }
  ]
 },
 "best-tours-in-manama": {
  "name": "Manama",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "bahrain-traditional-food-tasting-and-guided",
    "title": "Bahrain: Traditional Food Tasting and Guided Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/96d730afa8cfa75f54a4e502a570d179242a4916105d7a156a68004cd42184c7.png",
    "duration": "3 hours",
    "price": 117,
    "blurb": "3-hour trip from Manama visiting Bab Al Bahrain, Danet AlTawawish Restaurant & Cafe and Aloo basheer."
   },
   {
    "theme": "On the water",
    "slug": "bahrain-jarada-island-boat-tour-with-fishing",
    "title": "Bahrain: Jarada Island Boat Tour with Fishing",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9e8bbe70b660025fac4e7877f9c4342218a9896e6edf27269310f055d4fad9ff.jpg",
    "duration": "3 hours",
    "price": 780,
    "blurb": "Feel the thrill of the open sea as you cruise to Jarada Island"
   },
   {
    "theme": "Temples and heritage",
    "slug": "bahrain-heritage-tour",
    "title": "Bahrain Heritage Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35829611ad4b188c1bfcf2368e73ae5223fab66955751a5184785a28b6ac39b6.jpg",
    "duration": "6 hours",
    "price": 254,
    "blurb": "Al Fateh Mosque can hold 7000 worshippers."
   }
  ]
 },
 "best-tours-in-jerusalem": {
  "name": "Jerusalem",
  "picks": [
   {
    "theme": "Hiking and nature",
    "slug": "jerusalem-city-of-david-mountain-of-olives",
    "title": "Jerusalem: City of David & Mountain of Olives History Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0fe2c08ab787c079ca2d8b021f69af32bacfb20f462bb1353cfd11bb0496885.jpeg",
    "duration": "2 hours",
    "price": 234,
    "blurb": "2-hour trip from Jerusalem visiting City of David and Finish at:."
   },
   {
    "theme": "Temples and heritage",
    "slug": "the-israel-museum-and-ein-kerem-jerusalem-tour",
    "title": "The Israel Museum and Ein Kerem Jerusalem Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0fe2c08ab787c079ca2d8b021f69af32bacfb20f462bb1353cfd11bb0496885.jpeg",
    "duration": "8 hours",
    "price": 228,
    "blurb": "Full-day trip from Jerusalem visiting Israel Museum, Jerusalem and Church of the Visitation."
   },
   {
    "theme": "City and walking",
    "slug": "jerusalem-private-walking-tour-of-must-see-sacred",
    "title": "Jerusalem: Private Walking Tour of Must-See Sacred Sites",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7254047a40ccce65508efbfc9d6dc67ec9ca6baccb8f8142ff344210d30dddbe.jpg",
    "duration": "4 hours",
    "price": 263,
    "blurb": "Get to know Jerusalem through the eyes of a knowledgeable local Guide"
   }
  ]
 },
 "best-tours-in-yerevan": {
  "name": "Yerevan",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "khor-virap-noravank-private-tour-with-optional",
    "title": "Khor Virap, Noravank Private Tour with Optional Wine Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e5462900e0cfd77b2d55ae098268a05550e81e886678e12011887fa026db53b6.jpg",
    "duration": "9 hours",
    "price": 191,
    "blurb": "Full-day trip from Yerevan visiting Khor Virap, Noravank Monastery and Areni-1 Cave."
   },
   {
    "theme": "On the water",
    "slug": "khachkar-crafting-masterclass-unveiling-armenias",
    "title": "Khachkar Crafting Masterclass: Unveiling Armenia's Heritage",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/469762694c96c32e31c9c3291a296a0e30b90bc8653f10010ccb60126700b726.jpg",
    "duration": "2 hours",
    "price": 221,
    "blurb": "Hands-On Khachkar Crafting: Create your own khachkar under expert guidance."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "from-yerevan-khor-virap-noravank-birds-cave",
    "title": "From Yerevan: Khor Virap, Noravank, Bird's Cave, AreniWinery",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7993170dbb2556581d0ba2f69cf0cf5d3b0eec2402d7d5e832e14893d33122d5.png",
    "duration": "8 hours",
    "price": 259,
    "blurb": "Full-day trip from Yerevan visiting Khor Virap, Noravank Monastery and Areni-1 Cave."
   }
  ]
 },
 "best-tours-in-baku": {
  "name": "Baku",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "baku-wine-tasting-with-local-guide",
    "title": "Baku Wine Tasting with Local Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/210afac28fa35c0728cee12c23f51e1b101af70c3570fdeaded483c3294dd6b2.jpg",
    "duration": "9 hours",
    "price": 72,
    "blurb": "Full-day trip from Baku visiting Baku for wine tasting."
   },
   {
    "theme": "On the water",
    "slug": "baku-sunset-boat-cruise-with-flame-towers-skyline",
    "title": "Baku: Sunset Boat Cruise with Flame Towers & Skyline Views",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c36422c2868d72a6a867b079f60edba0ad32bd265344a5da1a4f4f1d826cd885.png",
    "duration": "1 hour",
    "price": 59,
    "blurb": "1-hour trip from Baku visiting Baku for tea, walk, sunset, scenic views on the way."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "baku-safari-guided-tour",
    "title": "Baku: Shamakhi Safari Tour with Local Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1304b1c7c8353724c741462c9f1d2f0466b02ebfe8213a7371db314e788b1695.jpg",
    "duration": "6.5 hours",
    "price": 455,
    "blurb": "Feel the thrill of an off-road ride through the stunning landscapes"
   }
  ]
 },
 "best-tours-in-ulaanbaatar": {
  "name": "Ulaanbaatar",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "ulaanbaatar-city-tour-terelj-horse-riding-nomad",
    "title": "Ulaanbaatar City tour, Terelj, Horse Riding & Nomad Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/62b4f83e73751b90b069bdd08ac2cdd689fcd49a814007a79637b7a76023a1cf.jpeg",
    "duration": "14 hours",
    "price": 259,
    "blurb": "Full-day trip from Ulaanbaatar visiting Gandantegchinlen Monastery, Zaisan Monument and National Museum of Mongolia."
   },
   {
    "theme": "Hiking and nature",
    "slug": "bogd-khan-mountain-tsetsee-gun-peak-hike",
    "title": "Bogd Khan Mountain: Tsetsee Gun Peak Hike & Monastery tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/90e848f8feebf04c2dea5ef2df8f4cfa1a276fe46cc440266bfe812e9ae41ae3.jpeg",
    "duration": "10 hours",
    "price": 220,
    "blurb": "Full-day trip from Ulaanbaatar visiting Bogd Khan Mountain, Tsetsee Gun and Manzushir Monastery."
   },
   {
    "theme": "Temples and heritage",
    "slug": "ulaanbaatar-aglag-buteel-temple-day-tour",
    "title": "Ulaanbaatar: Aglag Buteel Temple Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/48625ed16a6760b64d74bc7aba74c12d7d91543505c512304322fe0e3704f713.jpeg",
    "duration": "7 hours",
    "price": 130,
    "blurb": "Discover the Aglag Buteel Temple, a unique open-air complex"
   }
  ]
 },
 "best-tours-in-almaty": {
  "name": "Almaty",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "almaty-private-dinner-with-a-kazakh-family",
    "title": "Almaty: Private Dinner with a Kazakh Family",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79665ebc6de8cbabdf4d56f6cd3bd78e218160cdb2c8919538e34dbca18543e0.jpeg",
    "duration": "3 hours",
    "price": 389,
    "blurb": "Enjoy a private dinner and Kazakh hospitality in a welcoming family home"
   },
   {
    "theme": "On the water",
    "slug": "almaty-private-retro-cruise-in-a-1973-cadillac",
    "title": "Almaty: Private Retro Cruise in a 1973 Cadillac",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9d33ad251435637ca67c49dfd18b8dcba83b0140383d7ce3543437be4b74466f.jpeg",
    "duration": "3 hours",
    "price": 974,
    "blurb": "Ride in a premium convertible with a stunning panoramic glass roof."
   },
   {
    "theme": "Hiking and nature",
    "slug": "from-almaty-issyk-lake-oi-qaragai-resort-private",
    "title": "From Almaty: Issyk Lake & Oi-Qaragai Resort Private Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8f6dc5b223798c1a00f914e26598e5f094f14e9b50cd0eb2aa45af13ace53845.jpg",
    "duration": "11 hours",
    "price": 287,
    "blurb": "Full-day trip from Almaty visiting Lake Issyk, Lake Issyk and Mountain Resort «Oi-Qaragai Lesnaya Skazka»."
   }
  ]
 },
 "best-tours-in-mestia": {
  "name": "Mestia",
  "picks": [
   {
    "theme": "Hiking and nature",
    "slug": "mestia-horse-riding-tour-to-koruldi-lakes",
    "title": "Mestia: Horse Riding Tour to Koruldi Lakes",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8f4da111f5f165c803824a2b13e9a687e026ac37bc76357b4b2d85b5245a628b.jpg",
    "duration": "6 hours",
    "price": 311,
    "blurb": "Discover the beauty of the Caucasus Mountains on horseback"
   },
   {
    "theme": "Day trips",
    "slug": "private-tour-from-kutaisi-svaneti-and-mestia",
    "title": "Private tour from KUTAISI: SVANETI and MESTIA",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a7c01729325616de3e60d254d4ccaff5ddd503931e96bfe0b67b338e7ae56804.jpg",
    "duration": "13 hours",
    "price": 366,
    "blurb": "Full-day trip from Mestia visiting Enguri Dam and Mestia."
   },
   {
    "theme": "Hiking and nature",
    "slug": "koruldi-lakes-cross-over-the-mestia-hike-to-the",
    "title": "Koruldi Lakes, Cross over the Mestia, Hike to the Viewpoint",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ab27c4328396a1a67a55d5f29791d756cce5c84a47180a6edff381fba5c4a553.jpg",
    "duration": "4 hours",
    "price": 242,
    "blurb": "Half-day trip from Mestia visiting Koruldi Lakes."
   }
  ]
 },
 "best-tours-in-mecca": {
  "name": "Mecca",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "mecca-private-heritage-tour-with-hands-on-hijazi",
    "title": "Mecca: Private Heritage Tour with Hands-On Hijazi Cooking",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2757c31a6404b597dd8e4a723d68e6ff1aec17553b33b6a6c1db441e02c7c67.jpg",
    "duration": "6 hours",
    "price": 397,
    "blurb": "Half-day trip from Mecca visiting الحفره for lunch, food tasting, coffee tasting."
   },
   {
    "theme": "Temples and heritage",
    "slug": "mecca-bayt-al-aseel-makkah-heritage-visit",
    "title": "Mecca: Bayt Al-Aseel Makkah Heritage Visit",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8e2bc679e1a6976e58ddfc480210545fe375e83123bb2e2b6ecaaedf8330e94c.jpg",
    "duration": "3 hours",
    "price": 401,
    "blurb": "3-hour trip from Mecca visiting متحف بيت الأصيل and متحف بيت الأصيل."
   },
   {
    "theme": "Day trips",
    "slug": "from-makkah-half-day-ziarah-tour",
    "title": "From Makkah Half day Ziarah tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1f03c5668b2810ce3182cdd2a03e9c9d5c9103678fd7d1a25091c48c526a03a3.jpg",
    "duration": "4 hours",
    "price": 225,
    "blurb": "Feel the spiritual energy of Mount Arafat, where the Prophet gave his last sermon"
   }
  ]
 },
 "best-tours-in-aqaba": {
  "name": "Aqaba",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "wadi-rum-nomadic-survival-skills-sunset-zarb",
    "title": "Wadi Rum: Nomadic Survival Skills, Sunset & Zarb Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2beb254feda955270f80450a1c841f61be3dad6444f9b730d96193e945195709.jpg",
    "duration": "14 hours",
    "price": 130,
    "blurb": "Decipher ancient Nabataean rock art with a local Bedouin storyteller."
   },
   {
    "theme": "On the water",
    "slug": "aqaba-red-sea-snorkeling-boat-trip-with-buffet",
    "title": "Aqaba: Red Sea Snorkeling Boat Trip with Buffet Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6412cea472a06.jpeg",
    "duration": "4 hours",
    "price": 115,
    "blurb": "Half-day trip from Aqaba visiting Aqaba for snorkeling."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "wadi-rum-under-the-stars-night-safari-with-local",
    "title": "Wadi Rum: Under the Stars Night Safari with Local Bedouins",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7fb2f2d4916724767161548bc6f6beb70d8881f414b8c655864846c61cd711eb.png",
    "duration": "2 hours",
    "price": 77,
    "blurb": "2-hour trip from Aqaba visiting Jeep / SUV and Wadi Rum Protected Area."
   }
  ]
 },
 "best-tours-in-kazbegi": {
  "name": "Kazbegi",
  "picks": [
   {
    "theme": "Hiking and nature",
    "slug": "kazbegi-dariali-monastery-gveleti-waterfall",
    "title": "Kazbegi: Dariali Monastery, Gveleti Waterfall & Gergeti Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c7e0ced32127b7a1de7f3e9433e4a9a7cc7f867fd87fa851b7a76ae40b469cfe.jpg",
    "duration": "6 hours",
    "price": 156,
    "blurb": "Feel the power of cascading water at the Gveleti Big Waterfall"
   },
   {
    "theme": "Temples and heritage",
    "slug": "stepantsminda-gergeti-trinity-church-4x4-jeep-tour",
    "title": "Stepantsminda: Gergeti Trinity Church 4x4 Jeep Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ee3d5625d3e9faf58708a1c32f3316eab4520279672051350f46428e81994ebf.jpeg",
    "duration": "1 hour",
    "price": 68,
    "blurb": "Enjoy a scenic 4x4 Jeep tour from Stepantsminda to Gergeti Trinity Church"
   },
   {
    "theme": "Day trips",
    "slug": "kazbegisunset-horse-riding-tour-from-rooms-hotel",
    "title": "Kazbegi:Sunset Horse Riding Tour from Rooms Hotel Kazbegi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8fd58069b4b5e983746a57d32c6f17c86ce6db8206f9080accd03944e719a23b.jpeg",
    "duration": "1.5 hours",
    "price": 38,
    "blurb": "Immerse yourself in the natural beauty of Kazbegi on a horse riding adventure"
   }
  ]
 },
 "best-tours-in-bhaktapur": {
  "name": "Bhaktapur",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "bhaktapur-visit-3-ponds-durbarsquare-5-food",
    "title": "Bhaktapur: Visit 3+ Ponds, Durbarsquare & 5+ Food Testing",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/246a307ae9c58604e692ee86e8571f38ffcecbecd3a8c3e2e207ec9c069dff88.jpeg",
    "duration": "3 hours",
    "price": 78,
    "blurb": "3-hour trip from Bhaktapur visiting Bhaktapur Durbar Square for street food, walk, local snacks, food tasting, regional food."
   },
   {
    "theme": "Hiking and nature",
    "slug": "nagarkot-sunrise-changunarayan-hike-bhaktapur-day",
    "title": "Nagarkot: Sunrise, Changunarayan Hike & Bhaktapur Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5386856a60b67893a47c9a465464ccfbb2de4cd07af39c8ed51ba9926e8cc1b6.jpg",
    "duration": "8 hours",
    "price": 181,
    "blurb": "Full-day trip from Bhaktapur visiting Changu Narayan Temple and Bhaktapur Durbar Square."
   },
   {
    "theme": "Temples and heritage",
    "slug": "bhaktapur-nepal-half-day-world-heritage-city-tour",
    "title": "Bhaktapur, Nepal: Half-Day World Heritage City Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4ddb4adeaffa442ce291decf08996b64bbc88586257c148f50fa129ff03ff863.jpg",
    "duration": "4 hours",
    "price": 159,
    "blurb": "Discover the ancient city of Bhaktapur on a private guided tour"
   }
  ]
 },
 "best-tours-in-paro": {
  "name": "Paro",
  "picks": [
   {
    "theme": "Hiking and nature",
    "slug": "paro-chele-la-hike-to-kila-goenpa-6-hours",
    "title": "Paro: Chele La Hike to Kila Goenpa- 6 Hours",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3633051a3edd86bb78bb141fd60c389186195cb19580f4b6d7a4849ce7907890.png",
    "duration": "6 hours",
    "price": 273,
    "blurb": "Draped in colorful prayer flags and offering sweeping views of the Paro Valley."
   },
   {
    "theme": "Day trips",
    "slug": "from-phuentsholing-to-paro-valley-with-stops",
    "title": "From Phuentsholing to Paro Valley with Stops",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3eafed0f6a4d0a8c6c68912701837d15d8db9ddd609f7858a5eb5ea566ab791a.jpeg",
    "duration": "1 day",
    "price": 845,
    "blurb": "Full-day trip from Paro visiting Tachog Lhakhang, Kyichu Lhakhang and Rinpung Dzong."
   }
  ]
 },
 "best-tours-in-bentota": {
  "name": "Bentota",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "bentota-riverfront-sri-lankan-cooking-experience",
    "title": "Bentota: Riverfront Sri Lankan Cooking Experience",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1436909/img0/1600.webp",
    "duration": "8 hours",
    "price": 93,
    "blurb": "Full-day trip from Bentota visiting Bentota, Lunuganga Geoffrey Bawa’s Country Estate and Bentota River."
   },
   {
    "theme": "On the water",
    "slug": "bentota-private-mangrove-cave-boat-tour-wildlife",
    "title": "Bentota: Private Mangrove Cave Boat Tour & Wildlife Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1346729/img0/1600.webp",
    "duration": "1 hour",
    "price": 110,
    "blurb": "1-hour trip from Bentota visiting Bentota."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "exclusive-madu-river-safari-turtle-farm-private",
    "title": "Exclusive: Madu River Safari & Turtle Farm Private Day Trip",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-518284/img0/1600.webp",
    "duration": "6 hours",
    "price": 128,
    "blurb": "Half-day trip from Bentota visiting Madu Ganga and Kosgoda."
   }
  ]
 },
 "best-tours-in-amman": {
  "name": "Amman",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "amman-private-city-highlights-authentic-local",
    "title": "Amman: Private City Highlights & Authentic Local Food Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3ed63af8031471aa5893982aac3d6dc06337e92ee2732a06ee057eec74ee3ce0.jpg",
    "duration": "5 hours",
    "price": 241,
    "blurb": "Private experience with Jordanality, local expert guide"
   },
   {
    "theme": "On the water",
    "slug": "amman-silver-ring-crafting-workshop-with-samir",
    "title": "Amman: Silver Ring Crafting Workshop with Samir",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3a1557438f601a01b6865e68976367e48cde3162b3367012741a1cef56939575.jpg",
    "duration": "2 hours",
    "price": 98,
    "blurb": "Craft your own silver ring in a hands-on workshop in Amman"
   },
   {
    "theme": "Hiking and nature",
    "slug": "exclusive-private-tour-to-wadi-mujib-pink-lake",
    "title": "Exclusive Private Tour to Wadi Mujib, Pink Lake & Dead Sea",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c6be580609e785cb529d6c4172d389d445b7b330b7f2377d60150e518cb259a.jpeg",
    "duration": "10 hours",
    "price": 195,
    "blurb": "Full-day trip from Amman visiting Wadi al Mujib and Pink Lake, Jordan."
   }
  ]
 },
 "best-tours-in-kathmandu": {
  "name": "Kathmandu",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "thamel-rickshaw-tour-with-cultural-dinner-or-wine",
    "title": "Thamel: Rickshaw Tour with Cultural Dinner or Wine Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/42ebf22767bfaf4d5210b57f2a40e6b18f152c96818cc25f1b80f544dd42ef06.jpg",
    "duration": "4 hours",
    "price": 130,
    "blurb": "Half-day trip from Kathmandu visiting Thamel, Thamel and Thamel."
   },
   {
    "theme": "On the water",
    "slug": "beginner-friendly-rafting-adventure-on-the",
    "title": "Beginner-Friendly Rafting Adventure on the Trishuli River",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8b082703b95dd3b31cf0f1d60e77ebecdc2c75f9ca499f1e047f324bdb00514.jpg",
    "duration": "1 day",
    "price": 115,
    "blurb": "Originates from the Langtang Himal in central Nepal"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "kathmandu-valley-bird-watching-tour-with-guide",
    "title": "Kathmandu Valley: Bird Watching Tour with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/09087e152dc71f48d2d4759705a1ef1916f40e23f4a96a1bb0005ea532344b62.png",
    "duration": "12 hours",
    "price": 168,
    "blurb": "Discover the rich birdlife of Kathmandu Valley, a paradise for birdwatchers"
   }
  ]
 },
 "best-tours-in-thimphu": {
  "name": "Thimphu",
  "picks": [
   {
    "theme": "Wildlife and safari",
    "slug": "thimphu-private-cultural-wildlife-local-life-day",
    "title": "Thimphu: Private Cultural, Wildlife & Local Life Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/792f20e755e1036113e199d3e261b5e0ed357143323b2fcf8455ffdb2900e04f.jpg",
    "duration": "10 hours",
    "price": 206,
    "blurb": "Full-day trip from Thimphu visiting National Memorial Chorten, National Memorial Chorten and Simply Bhutan."
   },
   {
    "theme": "Day trips",
    "slug": "from-thimphu-punakha-dzong-and-suspension-bridge",
    "title": "From Thimphu: Punakha Dzong and Suspension Bridge Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b30df3eab083ac8c09a58f50e15889cf3a7d4a8d02de315b405a63c293980c41.jpg",
    "duration": "8 hours",
    "price": 650,
    "blurb": "Full-day trip from Thimphu visiting Dochula Pass, Chimi Lhakhang and Punakha Dzong."
   },
   {
    "theme": "Day trips",
    "slug": "from-paro-thimphu-day-trip-with-lunch-entry",
    "title": "From Paro: Thimphu Day Trip with Lunch & Entry Tickets",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/792f20e755e1036113e199d3e261b5e0ed357143323b2fcf8455ffdb2900e04f.jpg",
    "duration": "1 day",
    "price": 233,
    "blurb": "Full-day trip from Thimphu visiting Tachog Lhakhang Old Bridge, National Memorial Chorten and Royal Takin Preserve."
   }
  ]
 },
 "best-tours-in-alula": {
  "name": "Alula",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "alula-sharaan-platinum-dinner-safari-with-4",
    "title": "AlUla: Sharaan Platinum Dinner Safari with 4-Course Braai",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6cf9c61cfa44ce614f385f80801961f0ef28d26bffd9c6618b6ee1c46bd3a5c7.jpg",
    "duration": "7 hours",
    "price": 449,
    "blurb": "Traverse stunning AlUla landscapes in a Defender 130"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "al-ula-hegra-old-town-and-rock-elephant-walk",
    "title": "Al-Ula: Hegra, Old Town, and Rock Elephant walk tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5bb5dfa7adb7f2c2f1c6c8931bfaa24096bf4796c61cad4dd8f7b478e86f0103.jpeg",
    "duration": "5 hours",
    "price": 644,
    "blurb": "Old Town: Wander through historic streets and traditional mud-brick houses"
   },
   {
    "theme": "Workshops and culture",
    "slug": "alula-private-desert-kashta-coffee-workshop-sunset",
    "title": "AlUla: Private Desert Kashta, Coffee Workshop & Sunset",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cfabf6cda41151e240908185fa34c3176a09fc925c8468785bd8d6a953fa6b44.jpg",
    "duration": "5 hours",
    "price": 233,
    "blurb": "Half-day trip from AlUla visiting Rainbow Arch, AlUla and AlUla."
   }
  ]
 },
 "best-tours-in-kandy": {
  "name": "Kandy",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "kandy-traditional-cooking-class-in-a-village-with",
    "title": "Kandy: Traditional cooking class in a village with transport",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1310342/img0/1600.webp",
    "duration": "5 hours",
    "price": 84,
    "blurb": "Learn how to cook traditional Sri Lankan dishes with a local instructor"
   },
   {
    "theme": "On the water",
    "slug": "kandy-white-water-rafting-adventure-sports-in",
    "title": "Kandy: White Water Rafting & Adventure Sports in Kitulgala",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1294779/img0/1600.webp",
    "duration": "7 hours",
    "price": 81,
    "blurb": "Full-day trip from Kandy visiting Kithulaga White Water Rafting for rafting."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "kandy-ancient-lakes-sigiriya-landscape-wildlife",
    "title": "Kandy: Ancient Lakes, Sigiriya Landscape & Wildlife Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1450741/img0/1600.webp",
    "duration": "8 hours",
    "price": 94,
    "blurb": "Explore Sri Lanka's ancient irrigation landscape and rural scenery"
   }
  ]
 },
 "best-tours-in-vang-vieng": {
  "name": "Vang Vieng",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "vang-vieng-village-brickmaking-workshop-cooking",
    "title": "Vang Vieng: Village Brickmaking Workshop & Cooking Class",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/306df1a0f20c3a72c6d802944505cc39051f6d8a189c3daac9fd582e2ccd104a.png",
    "duration": "6 hours",
    "price": 124,
    "blurb": "Half-day trip from Vang Vieng visiting XFJ2+5F, Than None Cave (water cave tubing) and Hot air balloon flight."
   },
   {
    "theme": "On the water",
    "slug": "vang-vieng-nam-song-river-rafting-cave-tubing",
    "title": "Vang Vieng: Nam Song River Rafting, Cave Tubing & Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ff98695cc01be85a1638d92ff8c3dd50fd8eaa2d2b4ddb5c05f30bacf9e300a3.jpg",
    "duration": "4 hours",
    "price": 128,
    "blurb": "Half-day trip from Vang Vieng visiting Nam Song River, Nam Song River and ຖ້ຳນອນ ຂີ່ສະລິງ."
   },
   {
    "theme": "Hiking and nature",
    "slug": "vang-vieng-guided-cultural-heritage-waterfall-tour",
    "title": "Vang Vieng: Guided Cultural Heritage & Waterfall Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2447f055045893d9b4904f5095bf0b2269ec17aaac1153b491a0f4c8e012d960.jpeg",
    "duration": "5 hours",
    "price": 115,
    "blurb": "Discover the cultural heritage and natural beauty of Vang Vieng"
   }
  ]
 },
 "best-tours-in-luang-prabang": {
  "name": "Luang Prabang",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "luang-prabang-essentials-food-tour-with-15",
    "title": "Luang Prabang: Essentials Food Tour with 15+ Tastings",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0c72d9eed6bcb324549573e77c31695b48a21157be3d0ea426b0a3ca3c3505e8.jpg",
    "duration": "4 hours",
    "price": 77,
    "blurb": "Half-day trip from Luang Prabang visiting On foot, Local restaurant and On foot."
   },
   {
    "theme": "On the water",
    "slug": "luang-prabang-hidden-village-walk-local-crafts",
    "title": "Luang Prabang Hidden Village Walk & Local Crafts Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b6667cb6c157c7c7ed6ddcdb68e588c980520f24ba7a1965b1508eabf04650b8.jpg",
    "duration": "3.5 hours",
    "price": 110,
    "blurb": "Half-day trip from Luang Prabang visiting Tuk tuk, Traditional village and Tuk tuk."
   },
   {
    "theme": "Hiking and nature",
    "slug": "luang-prabang-hidden-temples-sacred-cave-hiking",
    "title": "Luang Prabang: Hidden Temples & Sacred Cave Hiking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c05facc7b7c8ce76460b297e49e406c3fb0a10a2693959fe9e15b201d6c7554e.jpg",
    "duration": "4.5 hours",
    "price": 116,
    "blurb": "Half-day trip from Luang Prabang visiting Tuk tuk and Traditional village."
   }
  ]
 },
 "best-tours-in-johor-bahru": {
  "name": "Johor Bahru",
  "picks": [
   {
    "theme": "City and walking",
    "slug": "full-day-private-city-highlight-trip-from-jb-or",
    "title": "Full Day Private City Highlight Trip from JB or Singapore",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/70e161c5f6086815d3f70ef97c8e7542f0d27fce19ef81b341c5e0227fa94161.png",
    "duration": "8.5 hours",
    "price": 397,
    "blurb": "Full-day trip from Johor Bahru visiting Skyscape Johor Bahru, Johor Ancient Temple and Sultan Abu Bakar Mosque."
   },
   {
    "theme": "Day trips",
    "slug": "desaru-day-trip-fruit-farm-mini-zoo-fireflies",
    "title": "Desaru Day Trip: Fruit Farm, Mini Zoo & Fireflies From JB/SG",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/746d2f2de7fe175c1db12100c3f5aa26f1779f2cadf97717ed18815d3828a92d.png",
    "duration": "4 hours",
    "price": 478,
    "blurb": "Half-day trip from Johor Bahru visiting Desaru Fruit Farm, Desaru Mini Zoo and Kota Tinggi Firefly Park."
   }
  ]
 },
 "best-tours-in-nong-khiaw": {
  "name": "Nong Khiaw",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "nong-khiaw-lao-cooking-class-baci-ceremony-with",
    "title": "Nong Khiaw: Lao Cooking Class & Baci Ceremony with Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/46eced64b50e25c9e666ad0bdafd0ca2138b7721a28a64d32ff05018e081a4cf.jpeg",
    "duration": "4 hours",
    "price": 72,
    "blurb": "Half-day trip from Nong Khiaw visiting Tuk tuk and Nong Khiaw."
   },
   {
    "theme": "On the water",
    "slug": "nong-khiaw-nam-ou-river-cruise-village-visit-lunch",
    "title": "Nong Khiaw: Nam Ou River Cruise, Village Visit & Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a11f0c66043c373282c55cf5a96489ad9dba755d874e887f01d814379a9408c.jpeg",
    "duration": "7 hours",
    "price": 85,
    "blurb": "Full-day trip from Nong Khiaw visiting River boat and Nong Khiaw."
   },
   {
    "theme": "City and walking",
    "slug": "cycling-through-rice-fields-hidden-villages",
    "title": "Cycling Through Rice Fields & Hidden Villages",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ed24acbd2e14ef7623fcb765232d716a8212301ec64aff66c39d5ebe4787fcef.jpeg",
    "duration": "7 hours",
    "price": 89,
    "blurb": "Full-day trip from Nong Khiaw visiting Nong Khiaw for long-tail boat ride."
   }
  ]
 },
 "best-tours-in-wadi-rum": {
  "name": "Wadi Rum",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "wadi-rum-bedouin-family-visit-desert-safari-dinner",
    "title": "Wadi Rum: Bedouin Family Visit, Desert Safari & Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f0a3a5c05531f3c017c249a9a4c05a4d57b2323d9e8b98fd0c02ee6423596f2d.jpeg",
    "duration": "2 days",
    "price": 96,
    "blurb": "Visit a real Bedouin family living traditionally deep in the desert"
   },
   {
    "theme": "City and walking",
    "slug": "wadi-rum-2-hour-camel-ride-at-sunsetsunrise",
    "title": "Wadi Rum: 2-Hour Camel Ride at Sunset/Sunrise Overnight",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/64824169875df.jpeg",
    "duration": "1 day",
    "price": 103,
    "blurb": "Full-day trip from Wadi Rum visiting Jeep / SUV, Wadi Rum Desert and Wadi Rum Fire Camp."
   },
   {
    "theme": "Day trips",
    "slug": "wadi-rum-full-day-tour-with-2-bedouin-guides",
    "title": "Wadi Rum: Full-Day Tour with 2 Bedouin Guides & Camp Stay",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bda8105786528e90c6df95623280e79c4caf3fffd359fdcf5e16561aa32a5fc4.jpeg",
    "duration": "22 hours",
    "price": 115,
    "blurb": "Full-day trip from Wadi Rum visiting Jeep / SUV, On foot and Jeep / SUV."
   }
  ]
 },
 "best-tours-in-pakse": {
  "name": "Pakse",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "pakse-khone-phapheng-waterfall-day-tour-with",
    "title": "Pakse: Khone Phapheng Waterfall Day Tour with Lunch & Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9617f81caa83941d024b0a570fad8e6c7428d60e2ccfedc181b7cdd5baf82a0f.jpg",
    "duration": "8 hours",
    "price": 299,
    "blurb": "Discover the roaring Khone Phapheng Waterfall, the \\"
   },
   {
    "theme": "Hiking and nature",
    "slug": "pakse-visit-bolaven-plateautad-fane-tad-yuang",
    "title": "Pakse: Visit Bolaven Plateau+Tad Fane & Tad Yuang Waterfalls",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c4a538c401bbdbb6509bc639b9d2bb74abf39a619f4a3502e7b4fa15bcdf1c36.jpg",
    "duration": "7.5 hours",
    "price": 325,
    "blurb": "Full-day trip from Pakse visiting Tad Fane Waterfall and Tad Yeung Waterfall."
   },
   {
    "theme": "Temples and heritage",
    "slug": "pakse-wat-phou-world-heritage-site-full-day-tour",
    "title": "Pakse: Wat Phou World Heritage Site Full-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/822ae3f49c37b441c6dda61276e5a1256dba1cee284adab2307d50757886275a.jpg",
    "duration": "7.5 hours",
    "price": 312,
    "blurb": "Full-day trip from Pakse visiting Vat Phou, Prasat Hong Nang Sida and Chez Maman."
   }
  ]
 },
 "best-tours-in-tel-aviv": {
  "name": "Tel Aviv",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "tel-avivfood-history-tour-of-jaffa-old-city-flea",
    "title": "Tel Aviv:Food & History Tour of Jaffa Old City & Flea Market",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79514ff34e5f14db.jpeg",
    "duration": "2 hours",
    "price": 169,
    "blurb": "2-hour trip from Tel Aviv visiting Jaffa, Jaffa and Finish at:."
   },
   {
    "theme": "Temples and heritage",
    "slug": "the-anu-museum-and-palmach-museum-tour-in-tel",
    "title": "The Anu Museum and Palmach Museum Tour in Tel Aviv",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/85f246cb12b3a9e60703610e25ccfd12f62525153bd9159612e8982e2e8b9541.jpeg",
    "duration": "2 hours",
    "price": 286,
    "blurb": "Explore ANU Museum of the Jewish People and its historical artifacts"
   },
   {
    "theme": "City and walking",
    "slug": "tel-aviv-private-bike-tour",
    "title": "Tel Aviv: Private Bike Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5bb228fe9259e.jpeg",
    "duration": "3 hours",
    "price": 208,
    "blurb": "Experience Tel Aviv's colorful and cosmopolitan atmosphere by bike"
   }
  ]
 },
 "best-tours-in-sigiriya": {
  "name": "Sigiriya",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "sigiriya-minneriya-jeep-safari-sri-lankan-cooking",
    "title": "Sigiriya: Minneriya Jeep Safari & Sri Lankan Cooking Class",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1474827/img0/1600.webp",
    "duration": "7 hours",
    "price": 81,
    "blurb": "Discover the wild beauty of Minneriya National Park on a thrilling jeep safari"
   },
   {
    "theme": "On the water",
    "slug": "sigiriya-to-trincomalee-kayaking-floating",
    "title": "Sigiriya to Trincomalee: Kayaking & Floating Restaurant Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1259990/img0/1600.webp",
    "duration": "7 hours",
    "price": 119,
    "blurb": "Full-day trip from Sigiriya visiting Kantale Lake, Kantale Lake and Finish at:."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "sigiriya-rock-elephant-safari-ayurvedic-massage",
    "title": "Sigiriya Rock, Elephant Safari & Ayurvedic Massage Day Trip",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1361505/img0/1600.webp",
    "duration": "8 hours",
    "price": 117,
    "blurb": "Full-day trip from Sigiriya visiting Sigiriya Lion Rock, Minneriya National Park and Sigiriya."
   }
  ]
 },
 "best-tours-in-hiroshima": {
  "name": "Hiroshima",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "onigiri-and-miso-soup-and-matcha-cooking-class-in-hiroshima",
    "title": "Onigiri and Miso Soup and Matcha Cooking Class in Hiroshima",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/onigiri-and-miso-soup-and-matcha-cooking-class-in-hiroshima/img0/1600.webp",
    "duration": "1.5 hours",
    "price": 140,
    "blurb": "Tour in Hiroshima, including Cooking Class Experience with Local Mothers (Onigiri/Rice and Japanese Sweets Wagashi."
   },
   {
    "theme": "On the water",
    "slug": "from-kyoto-osaka-hiroshima-okayama-naoshima-island-bus-tour-by-local-operator",
    "title": "From Kyoto/Osaka/Hiroshima/Okayama: Naoshima Island Bus Tour by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/from-kyoto-osaka-hiroshima-okayama-naoshima-island-bus-tour-by-local-operator/img0/1600.webp",
    "duration": "9 hours",
    "price": 140,
    "blurb": "Full-day tour in Hiroshima, taking in 本村８２７, Benesse House and Naoshima Pavilion."
   },
   {
    "theme": "Hiking and nature",
    "slug": "peace-park-castle-garden-and-city-walk-in-hiroshima",
    "title": "Peace Park, Castle, Garden and City Walk in Hiroshima",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/peace-park-castle-garden-and-city-walk-in-hiroshima/img0/1600.webp",
    "duration": "3 hours",
    "price": 132,
    "blurb": "3-hour tour in Hiroshima, including Professional local guide and Guided walking tour of Hiroshima’s main highlights."
   }
  ]
 },
 "best-tours-in-abu-dhabi": {
  "name": "Abu Dhabi",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "evening-desert-tour-with-sandboard-bbq-dinner-live",
    "title": "Evening Desert Tour with Sandboard, BBQ Dinner & Live Shows",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-741820/img0/1600.webp",
    "duration": "6 hours",
    "price": 119,
    "blurb": "Half-day trip from Abu Dhabi visiting Jeep / SUV and Al Khatim Desert."
   },
   {
    "theme": "On the water",
    "slug": "yas-island-multi-park-pass-abu-dhabi-two-three-or-four-parks",
    "title": "Yas Island Multi-Park Pass: Two, Three or Four Parks in Abu Dhabi",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878197/asiabylocals/tours/yas-island-multi-park-pass-abu-dhabi-two-three-or-four-parks/img1.jpg",
    "duration": "Flexible",
    "price": 137,
    "blurb": "Yas Island has four major parks within walking distance of each other, and buying them separately costs considerably more than a combined pass."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "abu-dhabi-desert-safari-with-bbq-belly-tannura",
    "title": "Abu Dhabi: Desert Safari with BBQ, Belly & Tannura Dance",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-170889/img0/1600.webp",
    "duration": "6 hours",
    "price": 137,
    "blurb": "Half-day trip from Abu Dhabi visiting Al Khatim Desert, View point and Emirates Tours & Safari Desert Camp."
   }
  ]
 },
 "best-tours-in-hoi-an": {
  "name": "Hoi An",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "marble-mountains-hoi-an-guided-day-tour-and-dinner",
    "title": "Marble Mountains, Hoi An Guided Day Tour and Dinner",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/marble-mountains-hoi-an-guided-day-tour-and-dinner/img0/1600.webp",
    "duration": "6 hours",
    "price": 47,
    "blurb": "Half-day tour in Hoi An, taking in Marble Mountains, Hoi An Ancient Town and Bai Choi Hoi An."
   },
   {
    "theme": "On the water",
    "slug": "hoi-an-countryside-bike-tour-and-basket-boat-ride-by-local-operator",
    "title": "Hoi An Countryside Bike Tour and Basket Boat Ride by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hoi-an-countryside-bike-tour-and-basket-boat-ride-by-local-operator/img0/1600.webp",
    "duration": "Flexible",
    "price": 47,
    "blurb": "Tour in Hoi An, taking in Cam Thanh Eco-Coconut Village."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "vinwonders-nam-hoi-an-safari-and-water-park",
    "title": "VinWonders Nam Hoi An Safari and Water Park",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/vinwonders-nam-hoi-an-safari-and-water-park/img0/1600.webp",
    "duration": "8.5 hours",
    "price": 250,
    "blurb": "Run by Tong Vn bike Tour, booked direct rather than through a reseller."
   }
  ]
 },
 "best-tours-in-da-nang": {
  "name": "Da Nang",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "michelin-selected-street-food-tour-with-local-guide-in-da-nang",
    "title": "Michelin-Selected Street Food Tour with Local Guide in Da Nang",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201311/asiabylocals/tours/michelin-selected-street-food-tour-with-local-guide-in-da-nang/img0.jpg",
    "duration": "3 hours",
    "price": 62,
    "blurb": "3-hour tour in Da Nang, taking in Local restaurant and Local café."
   },
   {
    "theme": "On the water",
    "slug": "da-nang-night-city-motorbike-and-han-cruise-by-aodai-riders-da-nang",
    "title": "Da Nang Night City Motorbike and Han Cruise by Aodai Riders (Da Nang)",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201288/asiabylocals/tours/da-nang-night-city-motorbike-and-han-cruise-by-aodai-riders-da-nang/img0.jpg",
    "duration": "4 hours",
    "price": 62,
    "blurb": "half-day tour in Da Nang, including Pick up and drop off for guests way city center for 3-4 and Dinner with Local Noodles( My Quang) for option with Han."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "safari-finding-the-most-endangered-monkey-in-the-world-in-da-nang",
    "title": "Safari - Finding the most endangered monkey in the World in Da Nang",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/safari-finding-the-most-endangered-monkey-in-the-world-in-da-nang/img0/1600.webp",
    "duration": "3 hours",
    "price": 83,
    "blurb": "3-hour tour in Da Nang, including To view the extremely shy monkeys, we provide binoculars and And during the trip, we provide water, fruit snacks."
   }
  ]
 },
 "best-tours-in-nusa-penida": {
  "name": "Nusa Penida",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "east-nusa-penida-tour-with-cave-temple-and-sunset-dinner-nusa-penida",
    "title": "East Nusa Penida Tour with Cave Temple and Sunset Dinner (Nusa Penida)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/east-nusa-penida-tour-with-cave-temple-and-sunset-dinner-nusa-penida/img0/1600.webp",
    "duration": "9 hours",
    "price": 173,
    "blurb": "Full-day tour in Nusa Penida, taking in Diamond Beach Nusa Penida, Atuh Beach and Rumah Pohon \"Tree House\"."
   },
   {
    "theme": "On the water",
    "slug": "premium-yacht-nusa-penida-manta-snorkeling-and-land-tour",
    "title": "Premium Yacht Nusa Penida Manta Snorkeling and Land Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/premium-yacht-nusa-penida-manta-snorkeling-and-land-tour/img0/1600.webp",
    "duration": "9 hours",
    "price": 132,
    "blurb": "Tour in Nusa Penida, including Premium yacht and Helper on the yacht."
   },
   {
    "theme": "Hiking and nature",
    "slug": "graceful-art-sacred-forest-serenity-and-lotus-bloom-in-nusa-penida",
    "title": "Graceful Art, Sacred Forest, Serenity and Lotus Bloom in Nusa Penida",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/graceful-art-sacred-forest-serenity-and-lotus-bloom-in-nusa-penida/img0/1600.webp",
    "duration": "7 hours",
    "price": 132,
    "blurb": "Full-day tour in Nusa Penida, taking in Taman Dedari, Sacred Monkey Forest Sanctuary and Uma Anyar Waterfall."
   }
  ]
 },
 "best-tours-in-ha-long": {
  "name": "Ha Long",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "dinner-cruise-with-buffet-and-live-music-in-ha-long",
    "title": "Dinner Cruise with Buffet and Live Music in Ha Long",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/dinner-cruise-with-buffet-and-live-music-in-ha-long/img0/1600.webp",
    "duration": "3.5 hours",
    "price": 70,
    "blurb": "Tour in Ha Long, including A/C transportation and English Speaking guide."
   },
   {
    "theme": "On the water",
    "slug": "ha-long-bay-luxury-cruise-with-buffet-kayak-sunset-party-by-local-operator",
    "title": "Ha Long Bay Luxury Cruise with Buffet, Kayak, Sunset Party by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-luxury-cruise-with-buffet-kayak-sunset-party-by-local-operator/img0/1600.webp",
    "duration": "6 hours",
    "price": 73,
    "blurb": "Half-day tour in Ha Long, including Buffet lunch and Kayaking or bamboo boat ride to visit Luon Cave."
   },
   {
    "theme": "Hiking and nature",
    "slug": "halfday-trek-to-ngu-lam-peak-and-trung-trang-cave-in-ha-long",
    "title": "Halfday Trek to Ngu Lam peak and Trung Trang cave in Ha Long",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/halfday-trek-to-ngu-lam-peak-and-trung-trang-cave-in-ha-long/img0/1600.webp",
    "duration": "3 hours",
    "price": 30,
    "blurb": "Tour in Ha Long, taking in Cat Ba National Park, Trung Trang Cave and Ngu Lam Peak."
   }
  ]
 },
 "best-tours-in-khiva": {
  "name": "Khiva",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "khiva-traditional-barak-dumpling-cooking-class",
    "title": "Khiva: Traditional Barak Dumpling Cooking Class",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bec9adb64bf8c2b7b56c090f7f1e515de705268de6903fa63d50929dcc1eb2c0.jpg",
    "duration": "2.5 hours",
    "price": 65,
    "blurb": "Learn to make traditional Barak dumplings in a Khiva courtyard"
   },
   {
    "theme": "Hiking and nature",
    "slug": "a-day-tour-from-khiva-5-ancient-fortresses",
    "title": "A day tour from Khiva: 5 Ancient Fortresses & Akhchakol Lake",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/80003aee14da8a5693617767170e8b6e6eadd3c05d71ea76ea71bcad45c875b2.png",
    "duration": "12 hours",
    "price": 195,
    "blurb": "Full-day trip from Khiva visiting Kyzyl Qala, Toprak Kala and Akhchakol Lake."
   },
   {
    "theme": "Temples and heritage",
    "slug": "ayazkala-toprakkala-kizilkala-fortress-tour-from",
    "title": "Ayazkala, Toprakkala & Kizilkala Fortress Tour From Khiva",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d371ef9283199c847c9f87ff8df3ac6a9598f258a75fc4992aa84a9084dd5820.jpeg",
    "duration": "5 hours",
    "price": 117,
    "blurb": "Explore the ancient fortresses of the Khorezm Oasis"
   }
  ]
 },
 "best-tours-in-tashkent": {
  "name": "Tashkent",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "tashkent-city-highlights-tour-tv-tower-plov",
    "title": "Tashkent: City Highlights Tour, TV Tower & Plov Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0e260029365b4371539c935043e8d205e6de6c6ef17d5b9507a015b7994ff5cd.jpg",
    "duration": "5 hours",
    "price": 169,
    "blurb": "Half-day trip from Tashkent visiting Amir Temur Square, Tashkent TV Tower and Chorsu Bozor."
   },
   {
    "theme": "On the water",
    "slug": "tashkent-uzbek-embroidery-craft-masterclass-tea",
    "title": "Tashkent: Uzbek Embroidery Craft Masterclass, Tea & Keepsake",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/tashkent-uzbek-embroidery-craft-masterclass-tea/img1/1600.webp",
    "duration": "2 hours",
    "price": 75,
    "blurb": "Learn traditional Uzbek embroidery from a skilled local artisan"
   },
   {
    "theme": "Hiking and nature",
    "slug": "samarkand-tajikistans-7-lakes-hike-with-local",
    "title": "Samarkand: Tajikistan's 7 Lakes Hike with Local Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/97d62bbbb53f39992866d02fba162232dcfef44697cfd5006904ebd497d6a1e0.jpeg",
    "duration": "10 hours",
    "price": 176,
    "blurb": "Full-day trip from Tashkent visiting Panjakent, Tajikistan and Fann Mountains, Tajikistan."
   }
  ]
 },
 "best-tours-in-bukhara": {
  "name": "Bukhara",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "dinner-and-folklore-show-at-divan-begi-madrasah",
    "title": "Dinner and Folklore Show at Divan Begi Madrasah in Bukhara",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/abcd4bf25bfa121b13e755d25d13b464cbc3812802abd0e20425c5cc124dbec0.jpg",
    "duration": "1 hour",
    "price": 85,
    "blurb": "Immerse yourself in Uzbek culture with a folklore show and dinner"
   },
   {
    "theme": "Wildlife and safari",
    "slug": "bukhara-desert-safari-camel-ride-and-emirs-summer",
    "title": "Bukhara: Desert Safari, Camel Ride And Emir's Summer Palace",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b211584c54b8771c1db80a5145cae2f5116c97aa606fbf9f3f3751d620250180.jpeg",
    "duration": "7 hours",
    "price": 182,
    "blurb": "Admire the beautiful scenery of Bukhara Oasis"
   },
   {
    "theme": "Hiking and nature",
    "slug": "bukharasamarkand-nurata-aydarkul-lake-desert-day",
    "title": "Bukhara/Samarkand: Nurata, Aydarkul Lake & Desert Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f274a1af5d1ae46cd0c13d276bc10b786d1c7b4c22d0d82a0c1f8e047db0db80.jpeg",
    "duration": "1 day",
    "price": 298,
    "blurb": "Immerse yourself in the rich history of the Silk Road at Rabat Malik"
   }
  ]
 },
 "best-tours-in-samarkand": {
  "name": "Samarkand",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "samarkand-guided-city-tour-with-cooking-class",
    "title": "Samarkand: Guided City Tour with Cooking Class & Workshops",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c38d152f406f4fd62f7b2a9e18e57fb7829503a96a5745319b735902f731017.jpg",
    "duration": "6 hours",
    "price": 104,
    "blurb": "Explore Samarkand's iconic landmarks on a guided tour"
   },
   {
    "theme": "On the water",
    "slug": "samarkand-crafts-gastronomy-ancient-afrasiab",
    "title": "Samarkand Crafts, Gastronomy & Ancient Afrasiab",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8bb81bd26bc198b3dbdfbbc1d13536d6d75e1dbefd5884e3a09210bc53c7981a.jpeg",
    "duration": "5 hours",
    "price": 130,
    "blurb": "Discover the ancient settlement of Afrasiab and its Sogdian frescoes"
   },
   {
    "theme": "Hiking and nature",
    "slug": "samarkand-tajikistan-seven-lakes-day-trip-with",
    "title": "Samarkand: Tajikistan Seven Lakes Day Trip with Panjakent",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6455f072f1944a83225cbe2d34aae9869be547d7b87e8096ae869bd54f5b446d.jpeg",
    "duration": "9 hours",
    "price": 99,
    "blurb": "Cross the border from Samarkand to Tajikistan on a day trip"
   }
  ]
 },
 "best-tours-in-osaka": {
  "name": "Osaka",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "osaka-street-food-tour-18-foods-and-3-drinks-at-4-eateries-by-local-operator",
    "title": "Osaka Street Food Tour: 18 Foods and 3 Drinks at 4 Eateries by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/osaka-street-food-tour-18-foods-and-3-drinks-at-4-eateries-by-local-operator/img0/1600.webp",
    "duration": "3 hours",
    "price": 99,
    "blurb": "3-hour tour in Osaka, taking in Shinsekai and Tsutenkaku."
   },
   {
    "theme": "On the water",
    "slug": "shore-excursion-for-cruise-guests-group-in-osaka",
    "title": "Shore Excursion for Cruise Guests（Group） in Osaka",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/shore-excursion-for-cruise-guests-group-in-osaka/img0/1600.webp",
    "duration": "7 hours",
    "price": 103,
    "blurb": "Full-day tour in Osaka, taking in Osaka Castle Park, Shitennoji and Tsutenkaku."
   },
   {
    "theme": "Hiking and nature",
    "slug": "minoh-forest-walk-and-giant-waterfall-with-local-lunch-in-osaka",
    "title": "Minoh Forest Walk and Giant Waterfall with Local Lunch in Osaka",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/minoh-forest-walk-and-giant-waterfall-with-local-lunch-in-osaka/img0/1600.webp",
    "duration": "4 hours",
    "price": 91,
    "blurb": "Half-day tour in Osaka, including Some snacks and seasonable fruit from a local shop on the and A drink, such as Japanese citrus cider."
   }
  ]
 },
 "best-tours-in-kashmir": {
  "name": "Kashmir",
  "picks": [
   {
    "theme": "On the water",
    "slug": "srinagar-cashmere-pashmina-craft-tour-with-master",
    "title": "Srinagar: Cashmere Pashmina Craft Tour with Master Artisans",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f182d4a1fb716b4bea45345ebd47fb754c925968208ff31b405e3dc68c760517.png",
    "duration": "1.5 hours",
    "price": 48,
    "blurb": "A hands-on visit to working pashmina weavers in Srinagar, watching the craft rather than just buying the result."
   },
   {
    "theme": "Temples and heritage",
    "slug": "srinagar-old-city-heritage-walking-tour-with",
    "title": "Srinagar Old City Heritage Walking Tour with Kahwa Tea",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c15ecf4e32b82cce5a1ade29ca68ae3d29566789e18652dd082cf7cfad0289a.jpg",
    "duration": "3 hours",
    "price": 42,
    "blurb": "A walking tour through Srinagar's old city lanes, workshops and mosques, with Kashmiri Kahwa tea along the way."
   },
   {
    "theme": "Day trips",
    "slug": "gulmarg-day-trip-horse-ride-through-scenic",
    "title": "Gulmarg Day Trip: Horse Ride Through Scenic Landscapes",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1750d272e65e7544af97961c41145107071839cf7fe4373972c32b813827e2ab.jpg",
    "duration": "8 hours",
    "price": 58,
    "blurb": "A Gulmarg day trip built around a horse ride through the meadow rather than the gondola alone."
   }
  ]
 },
 "best-tours-in-hanoi": {
  "name": "Hanoi",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "hanoi-hidden-food-gems-walking-motorbike-or-car-tour-by-local-operator",
    "title": "Hanoi Hidden Food Gems: Walking, Motorbike or Car Tour by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hanoi-hidden-food-gems-walking-motorbike-or-car-tour-by-local-operator/img0/1600.webp",
    "duration": "3 hours",
    "price": 47,
    "blurb": "3-hour tour in Hanoi, including Hotel pickup and drop-off in Hanoi Old Quarter and Friendly and knowledgeable local guide."
   },
   {
    "theme": "On the water",
    "slug": "bike-tour-through-hidden-gems-and-banana-island-in-hanoi",
    "title": "Bike Tour Through Hidden Gems and Banana Island in Hanoi",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201442/asiabylocals/tours/bike-tour-through-hidden-gems-and-banana-island-in-hanoi/img0.jpg",
    "duration": "3 hours",
    "price": 51,
    "blurb": "3-hour tour in Hanoi, taking in Hanoi Old Quarter."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "cuc-phuong-jungle-hike-and-wildlife-day-trip-escape-in-hanoi",
    "title": "Cuc Phuong Jungle Hike and Wildlife Day Trip – Escape in Hanoi",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/cuc-phuong-jungle-hike-and-wildlife-day-trip-escape-in-hanoi/img0/1600.webp",
    "duration": "10 hours",
    "price": 50,
    "blurb": "Full-day tour in Hanoi, including Hotel pickup and drop-off in the Old Quarter of Hanoi and Round-trip transportation by air-conditioned bus."
   }
  ]
 },
 "best-tours-in-kyoto": {
  "name": "Kyoto",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "private-sake-tasting-in-central-kyoto-with-sake-sommelier-by-local-operator",
    "title": "Private Sake Tasting in Central Kyoto with Sake Sommelier by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-sake-tasting-in-central-kyoto-with-sake-sommelier-by-local-operator/img0/1600.webp",
    "duration": "2 hours",
    "price": 99,
    "blurb": "2-hour tour in Kyoto, taking in Local bar."
   },
   {
    "theme": "On the water",
    "slug": "handcraft-rug-of-japanese-symbols-geisha-daruma-etc-in-kyoto",
    "title": "Handcraft Rug of Japanese Symbols(Geisha/Daruma/etc.) in Kyoto",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/handcraft-rug-of-japanese-symbols-geisha-daruma-etc-in-kyoto/img0/1600.webp",
    "duration": "2 hours",
    "price": 91,
    "blurb": "2-hour tour in Kyoto, including Rental fee for tufting tools and All necessary materials."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "early-bird-arashiyama-bamboo-and-tenryu-ji-tour",
    "title": "Early Bird Arashiyama Bamboo and Tenryu-ji Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/early-bird-arashiyama-bamboo-and-tenryu-ji-tour/img0/1600.webp",
    "duration": "3 hours",
    "price": 86,
    "blurb": "3-hour tour in Kyoto, taking in Public transport, Tenryuji Temple and Arashiyama Bamboo Forest."
   }
  ]
 },
 "best-tours-in-ho-chi-minh-city": {
  "name": "Ho Chi Minh City",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "vegan-walking-tour-not-just-vegan-food-in-ho-chi-minh-city",
    "title": "Vegan Walking Tour Not Just Vegan Food in Ho Chi Minh City",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/vegan-walking-tour-not-just-vegan-food-in-ho-chi-minh-city/img0/1600.webp",
    "duration": "3 hours",
    "price": 52,
    "blurb": "3-hour tour in Ho Chi Minh City, including All food and drinks are included and Raincoats or umbrellas."
   },
   {
    "theme": "On the water",
    "slug": "ben-thanh-princess-evening-dining-cruise-in-ha-long",
    "title": "Ben Thanh Princess Evening Dining Cruise",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ben-thanh-princess-evening-dining-cruise-in-ha-long/img0/1600.webp",
    "duration": "2 hours",
    "price": 49,
    "blurb": "2-hour tour in Ha Long, taking in Bitexco Financial Tower, Marina Tower Apartment and Vinhomes Golden River."
   },
   {
    "theme": "Hiking and nature",
    "slug": "hcm-tay-ninh-black-virgin-mountain-and-cao-dai-temple-tour-in-ho-chi-minh-city",
    "title": "HCM: Tay Ninh, Black Virgin Mountain, and Cao Dai Temple Tour in Ho Chi Minh City",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200545/asiabylocals/tours/hcm-tay-ninh-black-virgin-mountain-and-cao-dai-temple-tour-in-ho-chi-minh-city/img0.png",
    "duration": "11 hours",
    "price": 62,
    "blurb": "full-day tour in Ho Chi Minh City, including Round-trip transport from Ho Chi Minh City and Hotel pick-up & drop-off in District 1 and 4."
   }
  ]
 },
 "best-tours-in-ubud": {
  "name": "Ubud",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "quad-ride-waterfalls-and-authentic-cooking-class-in-ubud",
    "title": "Quad ride, waterfalls and Authentic Cooking Class in Ubud",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/quad-ride-waterfalls-and-authentic-cooking-class-in-ubud/img0/1600.webp",
    "duration": "2 hours",
    "price": 66,
    "blurb": "Tour in Ubud, including Welcome drinks and Pickup and drop-off (if the option is selected)."
   },
   {
    "theme": "On the water",
    "slug": "ayung-river-rafting-all-inclusive-with-optional-tour-in-ubud",
    "title": "Ayung River Rafting - All Inclusive with Optional Tour in Ubud",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-all-inclusive-with-optional-tour-in-ubud/img0/1600.webp",
    "duration": "7 hours",
    "price": 68,
    "blurb": "Tour in Ubud, taking in Ubud Rafting, Cantik Agriculture Luwak Coffee and Majas Spa Ubud."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "rice-terrace-elephant-cave-and-coffee-plantation-tour-in-ubud",
    "title": "Rice Terrace, Elephant Cave and Coffee Plantation Tour in Ubud",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/rice-terrace-elephant-cave-and-coffee-plantation-tour-in-ubud/img0/1600.webp",
    "duration": "6.5 hours",
    "price": 48,
    "blurb": "Half-day tour in Ubud, taking in Tegallalang Rice Terrace, Goa Gajah and Kumulilir."
   }
  ]
 },
 "best-tours-in-dubai": {
  "name": "Dubai",
  "picks": [
   {
    "theme": "Food and cooking",
    "slug": "dubai-luxury-desert-safari-5-star-dinner-shows",
    "title": "Dubai: Luxury Desert Safari, 5-Star Dinner & Shows",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-309188/img0/1600.webp",
    "duration": "6 hours",
    "price": 177,
    "blurb": "Half-day trip from Dubai visiting Al Sahra Desert Fortress by Tour Dubai for coffee, dessert, dinner, regional food, welcome refreshments."
   },
   {
    "theme": "On the water",
    "slug": "dubai-2h-private-yacht-cruise-soft-drinks-optional",
    "title": "Dubai: 2h Private Yacht Cruise + Soft Drinks & Optional BBQ",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-963646/img0/1600.webp",
    "duration": "2 hours",
    "price": 185,
    "blurb": "2-hour trip from Dubai visiting On foot, Dubai Harbour and Jumeirah Beach Residence."
   },
   {
    "theme": "Wildlife and safari",
    "slug": "dubai-full-day-desert-safari-wildlife-at-al-marmoo",
    "title": "Dubai: Full-Day Desert Safari, Wildlife at Al Marmoom Oasis",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1193518/img0/1600.webp",
    "duration": "10 hours",
    "price": 216,
    "blurb": "Full-day trip from Dubai visiting Dubai, Al Marmoom Café and Al Marmoom Oasis."
   }
  ]
 }
};

export function withMorePicks(slug: string, page: CityInfoData | null): CityInfoData | null {
    const extra = MORE[slug];
    if (!page || !extra) return page;
    const sections = [
        {
            title: `More Ways to Spend Your Time in ${extra.name}`,
            content: 'These are chosen so that each one is a different kind of day. They are not ranked. Prices are the listed price for one traveller and change with group size.',
        },
        ...extra.picks.map((t) => ({
            title: `${t.theme}: ${t.title}`,
            content: `${t.blurb} Listed duration: ${t.duration}. Listed price from $${t.price} for one traveller.`,
            tourCard: { slug: t.slug, title: t.title, description: t.blurb, price: `$${t.price}`, duration: t.duration, image: t.image },
        })),
    ];
    // Keep the page's closing section last.
    const at = Math.max(page.sections.length - 1, 0);
    return { ...page, sections: [...page.sections.slice(0, at), ...sections, ...page.sections.slice(at)] };
}
