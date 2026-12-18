// "Private or group tour?" pages for cities that list both kinds. Facts are a snapshot
// of the live tour listings taken on 12 Dec 2026.
import type { CityInfoData } from './cityInfoContent';

type Pick = { slug: string; title: string; image: string; duration: string; p: Record<string, number> };
type City = { city: string; name: string; country: string; private: Pick[]; group: Pick[] };

const CITIES: City[] = [
 {
  "city": "abu-dhabi",
  "name": "Abu Dhabi",
  "country": "uae",
  "private": [
   {
    "slug": "from-dubai-abu-dhabi-private-city-tour-with-5",
    "title": "From Dubai: Abu Dhabi Private City Tour with 5-Star Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1418333/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 461,
     "2": 921,
     "4": 1840
    }
   }
  ],
  "group": [
   {
    "slug": "from-dubai-abu-dhabi-small-group-day-tour-with",
    "title": "From Dubai: Abu Dhabi Small-Group Day-Tour with Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-54452/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 320,
     "2": 640,
     "4": 1278
    }
   }
  ]
 },
 {
  "city": "agra",
  "name": "Agra",
  "country": "india",
  "private": [
   {
    "slug": "same-day-taj-mahal-tour-by-car-from-delhi",
    "title": "Same Day Taj Mahal Tour by Car from Delhi - Private Agra Day Trip",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773467771/tours/agra/tours/agra_1773467771207_0.jpg",
    "duration": "12 hours",
    "p": {
     "1": 445,
     "2": 801,
     "4": 1513
    }
   }
  ],
  "group": [
   {
    "slug": "new-delhi-same-day-taj-mahal-group-tour-with",
    "title": "New Delhi: Same-Day Taj Mahal Group Tour With Luxury Urbania",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-same-day-taj-mahal-group-tour-with/img1/1600.webp",
    "duration": "11 hours",
    "p": {
     "1": 142,
     "2": 284,
     "4": 568
    }
   }
  ]
 },
 {
  "city": "almaty",
  "name": "Almaty",
  "country": "kazakhstan",
  "private": [
   {
    "slug": "almaty-private-charyn-canyon-kaindy-kolsai-lakes",
    "title": "Almaty: Private Charyn Canyon, Kaindy, Kolsai Lakes Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/639266607579e1a5aab14efcba6615a4b025205a8a6efc2385baa4ecc4aa3a55.jpg",
    "duration": "17 hours",
    "p": {
     "1": 572,
     "2": 780,
     "4": 1456
    }
   }
  ],
  "group": [
   {
    "slug": "small-group-charyn-canyon-kolsai-kaindy-lakes-day",
    "title": "Small-Group Charyn Canyon, Kolsai & Kaindy Lakes Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/32ccb2b32f4e7aa1a7880b0bf1564aabd6c239227ee465aff4794dda3ee8f279.jpg",
    "duration": "17 hours",
    "p": {
     "1": 94,
     "2": 188,
     "4": 375
    }
   }
  ]
 },
 {
  "city": "baku",
  "name": "Baku",
  "country": "azerbaijan",
  "private": [
   {
    "slug": "baku-adventure-adventure-tour",
    "title": "Baku: Guba, Candy Cane & Shahdag Adventure (Group/Private)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1a29ad756015a48e53e95ae72766b77ce6af90f3ab738bf1c8af7942e0021593.jpeg",
    "duration": "12 hours",
    "p": {
     "1": 43,
     "2": 85,
     "4": 169
    }
   }
  ],
  "group": [
   {
    "slug": "mountain-mountains-group-tour",
    "title": "Shahdag group tour with Candy Cane Mountains",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0c726b1d54f51fd886130700473010f4c4eb992b4d619024270455ca2f6f3253.jpg",
    "duration": "12 hours",
    "p": {
     "1": 64,
     "2": 128,
     "4": 255
    }
   }
  ]
 },
 {
  "city": "beijing",
  "name": "Beijing",
  "country": "china",
  "private": [
   {
    "slug": "beijing-mutianyu-great-wall-summer-palace-private",
    "title": "Beijing: Mutianyu Great Wall & Summer Palace Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a1dab0ff8ad2bed13ff9baeb5b7d4b894d16c407f376cbf4cf79f94b4f664a3.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 260,
     "2": 333,
     "4": 500
    }
   }
  ],
  "group": [
   {
    "slug": "beijing-mutianyu-great-wall-summer-palace-small",
    "title": "Beijing: Mutianyu Great Wall, Summer Palace Small Group Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/80f9f562ef06d44853dbe50a66a9fc02cc6de927560c2675fabad6800fff1581.jpg",
    "duration": "9 hours",
    "p": {
     "1": 123,
     "2": 232,
     "4": 437
    }
   }
  ]
 },
 {
  "city": "busan",
  "name": "Busan",
  "country": "south-korea",
  "private": [
   {
    "slug": "worry-free-return-busan-private-cruise-shore",
    "title": "(Worry-Free Return) Busan Private Cruise Shore Excursion",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/80634a12420cee2931b97804355ed0bf3ac8ed37f5acfb5c9e291ffa923ccd4f.png",
    "duration": "8 hours",
    "p": {
     "1": 650,
     "2": 650,
     "4": 975
    }
   }
  ],
  "group": [
   {
    "slug": "return-assurance-busan-small-group-cruise-shore",
    "title": "(Return Assurance) Busan Small Group Cruise Shore Excursion",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2e4b2555f9c5a79d106feb75644f981d22382e10c01bbc935e945b5af4c4b304.jpg",
    "duration": "8 hours",
    "p": {
     "1": 124,
     "2": 247,
     "4": 493
    }
   }
  ]
 },
 {
  "city": "chiang-mai",
  "name": "Chiang Mai",
  "country": "thailand",
  "private": [
   {
    "slug": "private-elephant-care-atv-zipline-waterfall-and-raft-in-chiang-mai",
    "title": "Private Elephant Care, ATV/Zipline, Waterfall and Raft in Chiang Mai",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-elephant-care-atv-zipline-waterfall-and-raft-in-chiang-mai/img0/1600.webp",
    "duration": "7.5 hours",
    "p": {
     "1": 350,
     "2": 350,
     "4": 350
    }
   }
  ],
  "group": [
   {
    "slug": "elephant-sanctuary-and-waterfall-group-tour-in-chiang-mai",
    "title": "Elephant Sanctuary and Waterfall Group Tour in Chiang Mai",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/elephant-sanctuary-and-waterfall-group-tour-in-chiang-mai/img0/1600.webp",
    "duration": "7 hours",
    "p": {
     "1": 61,
     "2": 122,
     "4": 245
    }
   }
  ]
 },
 {
  "city": "da-nang",
  "name": "Da Nang",
  "country": "vietnam",
  "private": [
   {
    "slug": "private-tour-to-golden-bridge-bana-hills-hoi-an-danang-da-nang",
    "title": "Private Tour to Golden Bridge - BaNa Hills : Hoi An/DaNang (Da Nang)",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201305/asiabylocals/tours/private-tour-to-golden-bridge-bana-hills-hoi-an-danang-da-nang/img0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 176,
     "2": 176,
     "4": 250
    }
   }
  ],
  "group": [
   {
    "slug": "bana-hills-and-golden-bridge-small-group-tour-in-da-nang",
    "title": "Bana Hills and Golden Bridge Small Group Tour in Da Nang",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201391/asiabylocals/tours/bana-hills-and-golden-bridge-small-group-tour-in-da-nang/img0.png",
    "duration": "9 hours",
    "p": {
     "1": 26,
     "2": 52,
     "4": 104
    }
   }
  ]
 },
 {
  "city": "delhi",
  "name": "Delhi",
  "country": "india",
  "private": [
   {
    "slug": "delhi-by-night-private-3-hour-luxury-tour",
    "title": "Delhi by Night: Private 3-Hour Luxury Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/delhi-by-night-private-3-hour-luxury-tour/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 29,
     "2": 58,
     "4": 116
    }
   }
  ],
  "group": [
   {
    "slug": "discover-old-delhi-3-hour-group-tour",
    "title": "Discover Old Delhi: 3-hour group tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/discover-old-delhi-3-hour-group-tour/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 25,
     "2": 25,
     "4": 30
    }
   }
  ]
 },
 {
  "city": "doha",
  "name": "Doha",
  "country": "qatar",
  "private": [
   {
    "slug": "from-doha-private-inland-sea-desert-safari-with",
    "title": "From Doha: Private Inland Sea Desert Safari with Camel Ride",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9fd86dd40355ac306f869dc218826d199c10dcd4b987b9ced885287ab0d35ed3.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 150,
     "2": 299,
     "4": 598
    }
   }
  ],
  "group": [
   {
    "slug": "qatar-shared-desert-safari-sandboard-camel-ride",
    "title": "Qatar Shared Desert Safari sandboard camel Ride inland sea",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/afbe7980614d0bc3d1f8c934af032e9a28f14ccb410a9010db166e0f558020d2.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 63,
     "2": 125,
     "4": 250
    }
   }
  ]
 },
 {
  "city": "dubai",
  "name": "Dubai",
  "country": "uae",
  "private": [
   {
    "slug": "dubai-private-full-day-city-tour-with-guide-driver",
    "title": "Dubai: Private Full-Day City Tour with Guide & Driver",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1453703/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 683,
     "2": 683,
     "4": 683
    }
   }
  ],
  "group": [
   {
    "slug": "from-dubai-fujairah-shared-tour-with-driverguide",
    "title": "From Dubai: Fujairah shared Tour with Driver/Guide",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1450185/img0/1600.webp",
    "duration": "6 hours",
    "p": {
     "1": 306,
     "2": 611,
     "4": 1221
    }
   }
  ]
 },
 {
  "city": "hanoi",
  "name": "Hanoi",
  "country": "vietnam",
  "private": [
   {
    "slug": "private-street-food-walking-tour-w-a-real-foodie-in-hanoi",
    "title": "Private Street Food Walking Tour w/ a Real Foodie in Hanoi",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-street-food-walking-tour-w-a-real-foodie-in-hanoi/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 42,
     "2": 76,
     "4": 146
    }
   }
  ],
  "group": [
   {
    "slug": "small-group-street-food-walking-tour-in-hanoi",
    "title": "Small-Group Street Food Walking Tour in Hanoi",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201425/asiabylocals/tours/small-group-street-food-walking-tour-in-hanoi/img0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 21,
     "2": 43,
     "4": 86
    }
   }
  ]
 },
 {
  "city": "hiroshima",
  "name": "Hiroshima",
  "country": "japan",
  "private": [
   {
    "slug": "hiroshima-and-miyajima-island-unesco-sites-private-tour-by-local-operator",
    "title": "Hiroshima and Miyajima Island UNESCO Sites Private Tour by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-and-miyajima-island-unesco-sites-private-tour-by-local-operator/img0/1600.webp",
    "duration": "6 hours",
    "p": {
     "1": 432,
     "2": 432,
     "4": 691
    }
   }
  ],
  "group": [
   {
    "slug": "hiroshima-and-miyajima-2-unesco-sites-1-day-small-group-tour-by-local-operator",
    "title": "Hiroshima and Miyajima: 2 UNESCO Sites 1-Day Small Group Tour by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-and-miyajima-2-unesco-sites-1-day-small-group-tour-by-local-operator/img0/1600.webp",
    "duration": "6.5 hours",
    "p": {
     "1": 102,
     "2": 203,
     "4": 406
    }
   }
  ]
 },
 {
  "city": "ho-chi-minh-city",
  "name": "Ho Chi Minh City",
  "country": "vietnam",
  "private": [
   {
    "slug": "cai-rang-floating-market-and-mekong-delta-private-tour-ho-chi-minh-city",
    "title": "Cai Rang Floating Market and Mekong Delta Private Tour (Ho Chi Minh City)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/cai-rang-floating-market-and-mekong-delta-private-tour-ho-chi-minh-city/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 334,
     "2": 363,
     "4": 434
    }
   }
  ],
  "group": [
   {
    "slug": "mekong-delta-small-group-day-trip",
    "title": "Mekong Delta Small Group Day Trip",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mekong-delta-small-group-day-trip/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 41,
     "2": 82,
     "4": 164
    }
   }
  ]
 },
 {
  "city": "hoi-an",
  "name": "Hoi An",
  "country": "vietnam",
  "private": [
   {
    "slug": "marble-monkey-mountain-hell-cave-private-in-hoi-an",
    "title": "Marble, Monkey Mountain, Hell Cave (Private) in Hoi An",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/marble-monkey-mountain-hell-cave-private-in-hoi-an/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 114,
     "2": 114,
     "4": 114
    }
   }
  ],
  "group": [
   {
    "slug": "marble-mountain-to-monkey-mountain-guided-group-tour",
    "title": "Marble Mountain to Monkey Mountain Guided Group Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/marble-mountain-to-monkey-mountain-guided-group-tour/img0/1600.webp",
    "duration": "4.5 hours",
    "p": {
     "1": 29,
     "2": 57,
     "4": 114
    }
   }
  ]
 },
 {
  "city": "hongkong",
  "name": "Hongkong",
  "country": "hong-kong",
  "private": [
   {
    "slug": "hong-kong-private-kowloon-tour-wong-tai-sin-chi",
    "title": "Hong Kong: Private Kowloon Tour Wong Tai Sin & Chi Lin",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b67d6f2cba78786950b0a686f660e4126e1c2abe51bb9310faa18b1c3c5ef72f.jpg",
    "duration": "4 hours",
    "p": {
     "1": 507,
     "2": 507,
     "4": 936
    }
   }
  ],
  "group": [
   {
    "slug": "hong-kong-kowloon-temples-markets-small-group-tour",
    "title": "Hong Kong: Kowloon Temples & Markets Small Group Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0508d3b8f9ebcfeb3bf7975af102692abdd996cf66c9d3ded11b3a70a2235efd.png",
    "duration": "4 hours",
    "p": {
     "1": 315,
     "2": 315,
     "4": 517
    }
   }
  ]
 },
 {
  "city": "istanbul",
  "name": "Istanbul",
  "country": "turkey",
  "private": [
   {
    "slug": "private-luxury-bosphorus-sunset-yacht-tour-with",
    "title": "Private Luxury Bosphorus Sunset Yacht Tour with Snacks",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/532f697115fdaeb6252589ffd0d49314e085b1ba1f62ab2221f6db6b2f30133e.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 88,
     "2": 175,
     "4": 349
    }
   }
  ],
  "group": [
   {
    "slug": "istanbul-sunset-or-day-small-group-yacht-cruise",
    "title": "Istanbul: Sunset or Day Small-Group Yacht Cruise with Snacks",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b378b339967624a64251cbacb6e2047a063e8f59abafb913142e1757a0bc226f.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 51,
     "2": 102,
     "4": 204
    }
   }
  ]
 },
 {
  "city": "jaipur",
  "name": "Jaipur",
  "country": "india",
  "private": [
   {
    "slug": "new-delhi-private-jaipur-day-tour-with-local-guide",
    "title": "New Delhi: Private Jaipur Day Tour with Local Guide",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/new-delhi-private-jaipur-day-tour-with-local-guide/img0/1600.webp",
    "duration": "18 hours",
    "p": {
     "1": 90,
     "2": 100,
     "4": 200
    }
   }
  ],
  "group": [
   {
    "slug": "from-delhi-jaipur-small-group-day-tour-with-guide",
    "title": "From Delhi: Jaipur Small-Group Day Tour with Guide & Pickup",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/from-delhi-jaipur-small-group-day-tour-with-guide/img0/1600.webp",
    "duration": "15 hours",
    "p": {
     "1": 90,
     "2": 90,
     "4": 130
    }
   }
  ]
 },
 {
  "city": "kathmandu",
  "name": "Kathmandu",
  "country": "nepal",
  "private": [
   {
    "slug": "kathmandu-private-tour-of-unesco-world-heritage",
    "title": "Kathmandu: Private Tour of UNESCO World Heritage Sites",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3a5870a160ecaa0268aef7a5ee48dc8d2bbfa018dfb852fea3d8df79196ce54f.jpg",
    "duration": "6 hours",
    "p": {
     "1": 130,
     "2": 234,
     "4": 364
    }
   }
  ],
  "group": [
   {
    "slug": "kathmandu-5-6-hour-4-site-unesco-world-heritage",
    "title": "Kathmandu: 5-6-Hour 4-Site UNESCO World Heritage Group Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3b66e37455619ae12461b5582dbc210714f6a43126ca0d80fa13ff61cab20de4.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 106,
     "2": 115,
     "4": 212
    }
   }
  ]
 },
 {
  "city": "kuala-lumpur",
  "name": "Kuala Lumpur",
  "country": "malaysia",
  "private": [
   {
    "slug": "kuala-lumpur-private-malacca-night-tour-wcruise",
    "title": "Kuala Lumpur: Private Malacca Night Tour w/Cruise & Trishaw",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-533745/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 345,
     "2": 345,
     "4": 604
    }
   }
  ],
  "group": [
   {
    "slug": "kuala-lumpur-klcc-night-market-small-group-tour",
    "title": "Kuala Lumpur: KLCC & Night Market Small Group Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1405223/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 94,
     "2": 188,
     "4": 374
    }
   }
  ]
 },
 {
  "city": "kyoto",
  "name": "Kyoto",
  "country": "japan",
  "private": [
   {
    "slug": "kyoto-customized-private-tour-in-1-day-with-licensed-guide-by-local-operator",
    "title": "Kyoto Customized Private Tour in 1 Day with Licensed Guide by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/kyoto-customized-private-tour-in-1-day-with-licensed-guide-by-local-operator/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 249,
     "2": 249,
     "4": 249
    }
   }
  ],
  "group": [
   {
    "slug": "osaka-to-kyoto-arashiyama-bamboo-grove-small-group-tour-by-local-operator",
    "title": "Osaka to Kyoto: Arashiyama Bamboo Grove Small Group Tour by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/osaka-to-kyoto-arashiyama-bamboo-grove-small-group-tour-by-local-operator/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 87,
     "2": 174,
     "4": 347
    }
   }
  ]
 },
 {
  "city": "langkawi",
  "name": "Langkawi",
  "country": "malaysia",
  "private": [
   {
    "slug": "langkawi-3-hour-private-mangrove-kilim-geoforest",
    "title": "Langkawi: 3-Hour Private Mangrove Kilim Geoforest Boat Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8959aacafa5e1ff55ac94eeb6d5590a764e6d2c90e849a2652db9179bc58b452.jpg",
    "duration": "3 hours",
    "p": {
     "1": 43,
     "2": 169,
     "4": 169
    }
   }
  ],
  "group": [
   {
    "slug": "langkawi-3-hour-shared-kilim-geoforest-mangrove",
    "title": "Langkawi: 3-Hour Shared Kilim Geoforest Mangrove Boat Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1071218/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 38,
     "2": 75,
     "4": 147
    }
   }
  ]
 },
 {
  "city": "manama",
  "name": "Manama",
  "country": "bahrain",
  "private": [
   {
    "slug": "discover-bahrain-private-guided-city-tour-with",
    "title": "Discover Bahrain: Private Guided City Tour with Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6fed2167ca7143f03161a06b932a080e783fc303c2c2fca832dd0b694f1a59eb.jpg",
    "duration": "5 hours",
    "p": {
     "1": 156,
     "2": 312,
     "4": 624
    }
   }
  ],
  "group": [
   {
    "slug": "around-bahrain-for-aidaprima-tourists-shared-tour",
    "title": "Around Bahrain For AIDAprima Tourists Shared Tour 5H",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e08c70fae963f690095b5dbc4c84f68e45eb4c3194a0872b39ecf616ad99959d.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 121,
     "2": 242,
     "4": 484
    }
   }
  ]
 },
 {
  "city": "mount-fuji",
  "name": "Mount Fuji",
  "country": "japan",
  "private": [
   {
    "slug": "private-car-day-tour-to-mt-fuji-hakone-and-owakudani",
    "title": "Private Car Day Tour to Mt. Fuji, Hakone and Owakudani",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-car-day-tour-to-mt-fuji-hakone-and-owakudani/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 80,
     "2": 159,
     "4": 318
    }
   }
  ],
  "group": [
   {
    "slug": "mt-fuji-and-hakone-ropeway-small-group-day-tour-from-tokyo-mount-fuji",
    "title": "Mt. Fuji and Hakone Ropeway Small Group Day Tour from Tokyo (Mount Fuji)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-hakone-ropeway-small-group-day-tour-from-tokyo-mount-fuji/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 92,
     "2": 183,
     "4": 366
    }
   }
  ]
 },
 {
  "city": "muscat",
  "name": "Muscat",
  "country": "oman",
  "private": [
   {
    "slug": "from-muscat-nizwa-green-mountain-private-full-day",
    "title": "From Muscat: Nizwa & Green Mountain - Private Full-Day Tour in German",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/27195a768a788900475f8ae730bbffebe6bd0ef65eefa1cbd7393ee488c0f887.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 798,
     "2": 798,
     "4": 1197
    }
   }
  ],
  "group": [
   {
    "slug": "from-muscat-shared-nizwabirkat-al-mouzgreen",
    "title": "From Muscat: Shared Nizwa-Birkat Al Mouz-Green Mountain Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/232166e3e92458e79894d48cc0433ed5bf52b4f9df6ff6a474fec0598242b1e3.png",
    "duration": "9 hours",
    "p": {
     "1": 107,
     "2": 214,
     "4": 427
    }
   }
  ]
 },
 {
  "city": "nara",
  "name": "Nara",
  "country": "japan",
  "private": [
   {
    "slug": "yakushi-ji-temple-spiritual-tour",
    "title": "Deep Nara: Private Temple & Mountain Escape Beyond the Deer Park",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031897/asiabylocals/tours/nara-deep-temple-mountain-escape/img0.png",
    "duration": "8 hours",
    "p": {
     "1": 629,
     "2": 629,
     "4": 629
    }
   }
  ],
  "group": [
   {
    "slug": "kyoto-and-nara-small-group-tour-with-temples-and-deer-park",
    "title": "Kyoto and Nara Small Group Tour with Temples and Deer Park",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/kyoto-and-nara-small-group-tour-with-temples-and-deer-park/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 179,
     "2": 358,
     "4": 715
    }
   }
  ]
 },
 {
  "city": "osaka",
  "name": "Osaka",
  "country": "japan",
  "private": [
   {
    "slug": "osaka-private-night-tour-hidden-alleys-and-local-streets-by-local-operator",
    "title": "Osaka Private Night Tour: Hidden Alleys and Local Streets by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/osaka-private-night-tour-hidden-alleys-and-local-streets-by-local-operator/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 144,
     "2": 187,
     "4": 353
    }
   }
  ],
  "group": [
   {
    "slug": "osaka-flavors-group-tour",
    "title": "Osaka: Small Group, Big Flavors & Hidden Local Secrets Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787671505/asiabylocals/tours/osaka-osaka-small-group-big-flavors-hidden-local-secrets-tour/img0.png",
    "duration": "3 hours",
    "p": {
     "1": 169,
     "2": 265,
     "4": 530
    }
   }
  ]
 },
 {
  "city": "riyadh",
  "name": "Riyadh",
  "country": "saudi-arabia",
  "private": [
   {
    "slug": "riyadh-vip-edge-of-the-world-4x4excursion-private",
    "title": "Riyadh: VIP Edge of the World 4x4Excursion (Private)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f44120c7510263b87f1d1c0ef7c9c8ca2b5b24cb39cd8d0359c0e48eb085e363.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 260,
     "2": 455,
     "4": 683
    }
   }
  ],
  "group": [
   {
    "slug": "riyadh-edge-of-the-world-shared-tour",
    "title": "Riyadh: Edge of The World Shared Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1522f7a9621b2b5cd9c9dab82eeec6e3697fac8bfb752f9afde0cda2ecd61cea.jpg",
    "duration": "6 hours",
    "p": {
     "1": 90,
     "2": 180,
     "4": 359
    }
   }
  ]
 },
 {
  "city": "samarkand",
  "name": "Samarkand",
  "country": "uzbekistan",
  "private": [
   {
    "slug": "samarkand-private-walking-tour-of-5-iconic-sites",
    "title": "Samarkand: Private Walking Tour of 5 Iconic Sites",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ef0edd491f75de845da495ef68851aec87d3b16a2ff403cc8b6ee8583d9dcd08.jpg",
    "duration": "5 hours",
    "p": {
     "1": 99,
     "2": 99,
     "4": 149
    }
   }
  ],
  "group": [
   {
    "slug": "samarkand-one-day-tour-one-day-walking-group-tour",
    "title": "Samarkand One Day Tour: one day walking & group tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d89808837d01850ac7360ff7ee5dad0aea004abee5239f72d846973bbe671beb.jpg",
    "duration": "6 hours",
    "p": {
     "1": 33,
     "2": 65,
     "4": 130
    }
   }
  ]
 },
 {
  "city": "sapa",
  "name": "Sapa",
  "country": "vietnam",
  "private": [
   {
    "slug": "from-ta-van-private-trekking-tour-to-giang-ta-chai-and-su-pan-in-sapa",
    "title": "From Ta Van: Private Trekking Tour to Giang Ta Chai and Su Pan in Sapa",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/from-ta-van-private-trekking-tour-to-giang-ta-chai-and-su-pan-in-sapa/img0/1600.webp",
    "duration": "5.5 hours",
    "p": {
     "1": 39,
     "2": 65,
     "4": 130
    }
   }
  ],
  "group": [
   {
    "slug": "trekking-sapa-one-day-with-group-tour",
    "title": "Trekking Sapa One Day With Group Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/trekking-sapa-one-day-with-group-tour/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 68,
     "2": 68,
     "4": 68
    }
   }
  ]
 },
 {
  "city": "sapporo",
  "name": "Sapporo",
  "country": "japan",
  "private": [
   {
    "slug": "sapporo-vehicle-private-tour",
    "title": "Noboribetsu and Lake Toya: Private Guided Day with Your Own Vehicle",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788015149/asiabylocals/tours/sapporo-noboribetsu-and-lake-toya-private-guided-day-with-your-own-vehicle/img0.jpg",
    "duration": "10 hours",
    "p": {
     "1": 455,
     "2": 455,
     "4": 455
    }
   }
  ],
  "group": [
   {
    "slug": "sapporo-noboribetsu-group-tour",
    "title": "Lake Toya, Niseko and Noboribetsu: Seasonal Small-Group Day Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788015088/asiabylocals/tours/sapporo-lake-toya-niseko-and-noboribetsu-seasonal-small-group-day-tour/img0.png",
    "duration": "10 hours",
    "p": {
     "1": 136,
     "2": 273,
     "4": 546
    }
   }
  ]
 },
 {
  "city": "seoul",
  "name": "Seoul",
  "country": "south-korea",
  "private": [
   {
    "slug": "seoul-private-palace-dmz-experience-with-north",
    "title": "Seoul: Private Palace & DMZ Experience with North Korea View",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9564697a514d0032db154551a93cded8d85ce404d4d4b4a042f6b09c8072c437.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 546,
     "2": 598,
     "4": 983
    }
   }
  ],
  "group": [
   {
    "slug": "seoul-dmz-small-group-tour-with-lunch-north-korea",
    "title": "Seoul: DMZ Small-Group Tour with Lunch & North Korea View",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/43e4f501bad3975debe95bac8919a4e4e2045b5609d8340fdc276487c1c8c01a.png",
    "duration": "7.5 hours",
    "p": {
     "1": 129,
     "2": 258,
     "4": 515
    }
   }
  ]
 },
 {
  "city": "siem-reap",
  "name": "Siem Reap",
  "country": "cambodia",
  "private": [
   {
    "slug": "private-angkor-wat-sunrisesunset-tuk-tuk-tour",
    "title": "Private Angkor Wat Sunrise/Sunset Tuk-Tuk Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-angkor-wat-sunrise-sunset-tuk-tuk-tour/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 34,
     "2": 34,
     "4": 68
    }
   }
  ],
  "group": [
   {
    "slug": "angkor-wat-small-group-sunrise-or-sunset-tour",
    "title": "Angkor Wat: Small-Group Sunrise or Sunset Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/angkor-wat-small-group-sunrise-or-sunset-tour/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 20,
     "2": 39,
     "4": 78
    }
   }
  ]
 },
 {
  "city": "sigiriya",
  "name": "Sigiriya",
  "country": "sri-lanka",
  "private": [
   {
    "slug": "sigiriya-national-private-tour",
    "title": "From Sigiriya Minneriya National Park Private Elephant Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-634090/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 31,
     "2": 68,
     "4": 123
    }
   }
  ],
  "group": [
   {
    "slug": "sigiriya-minneriya-national-park-shared-safari",
    "title": "Sigiriya: Minneriya National Park Shared Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1364054/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 37,
     "2": 72,
     "4": 142
    }
   }
  ]
 },
 {
  "city": "singapore",
  "name": "Singapore",
  "country": "singapore",
  "private": [
   {
    "slug": "private-chinatown-heritage-tour-with-best-8-local",
    "title": "Private Chinatown Heritage Tour with Best 8 Local Tastings",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sg-687691/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 411,
     "2": 411,
     "4": 741
    }
   }
  ],
  "group": [
   {
    "slug": "chinatown-heritage-walk-street-food-tasting-small",
    "title": "Chinatown Heritage Walk & Street Food Tasting (Small Group)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sg-1003353/img0/1600.webp",
    "duration": "2.5 hours",
    "p": {
     "1": 87,
     "2": 173,
     "4": 345
    }
   }
  ]
 },
 {
  "city": "tbilisi",
  "name": "Tbilisi",
  "country": "georgia",
  "private": [
   {
    "slug": "mtskheta-uplistsikhe-borjomi-private-tour-from",
    "title": "Mtskheta, Uplistsikhe & Borjomi Private Tour From Tbilisi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c7fe2c2b8cbb24ce24c9f1aa583167ae4f52ee9961441d8bb5d867b4c217b088.jpg",
    "duration": "10 hours",
    "p": {
     "1": 245,
     "2": 245,
     "4": 367
    }
   }
  ],
  "group": [
   {
    "slug": "from-tbilisi-gori-and-uplistsikhe-group-tour",
    "title": "From Tbilisi: Gori and Uplistsikhe Group Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/58ac723a23cecd6eedc3dc905f150a02564384d2177666f5870e0004c85867b2.png",
    "duration": "10 hours",
    "p": {
     "1": 29,
     "2": 58,
     "4": 115
    }
   }
  ]
 },
 {
  "city": "tokyo",
  "name": "Tokyo",
  "country": "japan",
  "private": [
   {
    "slug": "private-2-hour-e-bike-ride-city-or-imperial-palace-in-tokyo",
    "title": "Private 2-Hour E-Bike Ride, City or Imperial Palace in Tokyo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-2-hour-e-bike-ride-city-or-imperial-palace-in-tokyo/img0/1600.webp",
    "duration": "2 hours",
    "p": {
     "1": 106,
     "2": 106,
     "4": 211
    }
   }
  ],
  "group": [
   {
    "slug": "small-group-imperial-palace-historical-walking-tour-in-tokyo",
    "title": "Small-group Imperial Palace Historical Walking Tour in Tokyo",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/small-group-imperial-palace-historical-walking-tour-in-tokyo/img0/1600.webp",
    "duration": "2 hours",
    "p": {
     "1": 30,
     "2": 61,
     "4": 121
    }
   }
  ]
 },
 {
  "city": "ubud",
  "name": "Ubud",
  "country": "indonesia",
  "private": [
   {
    "slug": "private-mount-batur-sunrise-jeep-and-natural-hot-spring",
    "title": "Private Mount Batur Sunrise Jeep and Natural Hot Spring",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-mount-batur-sunrise-jeep-and-natural-hot-spring/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 68,
     "2": 76,
     "4": 121
    }
   }
  ],
  "group": [
   {
    "slug": "mount-batur-shared-jeep-sunrise-and-hot-spring-tour",
    "title": "Mount Batur Shared Jeep Sunrise and Hot Spring Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-shared-jeep-sunrise-and-hot-spring-tour/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 26,
     "2": 53,
     "4": 105
    }
   }
  ]
 },
 {
  "city": "uluwatu",
  "name": "Uluwatu",
  "country": "indonesia",
  "private": [
   {
    "slug": "bali-cruise-private-customizable-shore-excursion-north-and-south-uluwatu",
    "title": "Bali Cruise Private Customizable Shore Excursion North and South (Uluwatu)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/bali-cruise-private-customizable-shore-excursion-north-and-south-uluwatu/img0/1600.webp",
    "duration": "6 hours",
    "p": {
     "1": 110,
     "2": 189,
     "4": 265
    }
   }
  ],
  "group": [
   {
    "slug": "small-group-benoa-shore-excursion-bali-highlights",
    "title": "Small-Group Benoa Shore Excursion Bali Highlights",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/small-group-benoa-shore-excursion-bali-highlights/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 75,
     "2": 75,
     "4": 149
    }
   }
  ]
 },
 {
  "city": "vientiane",
  "name": "Vientiane",
  "country": "laos",
  "private": [
   {
    "slug": "vientiane-traditional-food-tour",
    "title": "Vientiane Private Food Tour & Traditional Dance Show",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/56168ed39815273c5fae13b3a125c2c986de8e3278b9d53972bf2fac9ea793af.jpg",
    "duration": "4 hours",
    "p": {
     "1": 224,
     "2": 286,
     "4": 429
    }
   }
  ],
  "group": [
   {
    "slug": "vientiane-tastings-food-tour",
    "title": "Vientiane: Small-Group Street Food Tour with Tastings",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/14df16535a26ff9016e2993507032d4ad0976b380a057fc029c81ed78286a01c.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 146,
     "2": 291,
     "4": 581
    }
   }
  ]
 },
 {
  "city": "yerevan",
  "name": "Yerevan",
  "country": "armenia",
  "private": [
   {
    "slug": "from-yerevan-khor-virap-garni-geghard-private-tour",
    "title": "From Yerevan: Khor Virap, Garni, & Geghard Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/44b50935547973c8da3a0529894a2e8c818b60c4646e6ff7c6cc351a5941420b.jpg",
    "duration": "8 hours",
    "p": {
     "1": 184,
     "2": 184,
     "4": 275
    }
   }
  ],
  "group": [
   {
    "slug": "group-tour-khor-virap-garni-geghard-day-trip-with",
    "title": "Group tour: Khor Virap, Garni, & Geghard Day Trip with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/951040c3be5a5b177662ef9b23e0fe1ac5af0aad752add1e9b02d6ee5a200e97.jpg",
    "duration": "8 hours",
    "p": {
     "1": 26,
     "2": 52,
     "4": 104
    }
   }
  ]
 }
];

const usd = (n: number) => `USD ${n.toLocaleString('en-US')}`;

const slugFor = (c: City) => `private-vs-group-tour-in-${c.city}`;

const priceLine = (t: Pick) =>
  [`${usd(t.p['1'])} for 1 traveller`, `${usd(t.p['2'])} total for 2`, t.p['4'] ? `${usd(t.p['4'])} total for 4` : ''].filter(Boolean).join(', ');

const section = (kind: string, t: Pick) => ({
  title: `${kind}: ${t.title}`,
  content: `${t.duration ? `Listed duration: ${t.duration}. ` : ''}Listed price: ${priceLine(t)}.`,
  tourCard: { slug: t.slug, title: t.title, description: priceLine(t), price: `From ${usd(t.p['1'])}`, duration: t.duration, image: t.image },
});

function page(c: City): CityInfoData {
  const p = c.private[0];
  const g = c.group[0];
  const faqs = [
    { q: `Is a private tour better than a group tour in ${c.name}?`, a: 'It depends on what you want. A private tour is only your party; a group or shared tour is joined with other travellers. Compare the total for your group size and what each one includes.' },
    { q: `How much is a private tour in ${c.name} for 2 people?`, a: `In this comparison the lower-priced private example is listed at ${usd(p.p['2'])} total for 2 travellers.` },
    { q: `How much is a group tour in ${c.name} for 2 people?`, a: `In this comparison the lower-priced group example is listed at ${usd(g.p['2'])} total for 2 travellers.` },
  ];
  return {
    title: `Private or Group Tour in ${c.name}: Which Should You Book?`,
    seoTitle: `Private vs Group Tour in ${c.name}`,
    description: `Real listed prices for private and group tours in ${c.name}, and how to choose between them.`,
    heroImage: p.image,
    sections: [
      { title: 'The Short Answer', content: `Choose **private** if you want your own party only and to ask about changing the pace or stops. Choose a **group** tour if joining others is fine and you want to see what a shared seat costs. In the ${c.name} examples below, two travellers pay ${usd(p.p['2'])} for the private one and ${usd(g.p['2'])} for the group one. The two are listed with a similar length, but routes and inclusions can differ, so check both tour pages before comparing.` },
      ...c.private.map((t) => section('Private', t)),
      ...c.group.map((t) => section('Group', t)),
      { title: 'Check Before You Pay', content: `1. Is hotel pickup included, and from which area?\n2. Are entrance tickets and meals included?\n3. For a group tour: what is the largest group, and what happens if not enough people join?\n4. For a private tour: is the price for your whole party, and is a guide included or only a driver?\n\nYou can ask about any ${c.name} tour on WhatsApp (+91 84495 38716) or at info@asiabylocals.com before booking.` },
    ],
    faqs,
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  };
}

export function getPrivateVsGroupContent(slug: string): CityInfoData | null {
  const c = CITIES.find((x) => slugFor(x) === slug);
  return c ? page(c) : null;
}

/** "city/slug" of every page above, so the tour route can tell them apart from tour slugs. */
export const PRIVATE_VS_GROUP_PATHS = new Set(CITIES.map((c) => `${c.city}/${slugFor(c)}`));
