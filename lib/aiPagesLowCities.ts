// AI-search pages (best tours / direct-or-app / guide cost) for the cities that had the
// fewest pages in the 2026-12-06 audit. Facts are a snapshot of the live tour listings.
import type { CityInfoData } from './cityInfoContent';

type Pick = { slug: string; title: string; image: string; duration: string; p: Record<string, number> };
type City = { city: string; name: string; country: string; count: number; miss: string[]; slugs: { best: string; direct: string; cost: string }; picks: Pick[] };

const CITIES: City[] = [
 {
  "city": "borjomi",
  "name": "Borjomi",
  "country": "georgia",
  "count": 12,
  "slugs": {
   "best": "best-tours-in-borjomi",
   "direct": "should-i-book-borjomi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-borjomi"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "bakuriani-caucasus-mountains-snowshoe-hike",
    "title": "Bakuriani: Caucasus Mountains Snowshoe Hike",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2bd17027940af683b686508b92c0ff6d8c01a01f8a786bc1bab512f0c6de0da4.jpeg",
    "duration": "4.5 hours",
    "p": {
     "1": 74,
     "2": 147,
     "4": 220
    }
   },
   {
    "slug": "borjomi-mineral-water-park-and-mtsvane-monastery",
    "title": "Borjomi: Mineral Water Park and Mtsvane Monastery Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eda4f45cfb2a8c121d19194f9f24f371dbe50383f2103bfb86bc09a6ee864098.jpeg",
    "duration": "10 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 585
    }
   },
   {
    "slug": "buggy-tour-to-the-lakes-from-borjomi",
    "title": "Buggy Tour to the Lakes from borjomi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/20e87ae07d4fa113d0529608f73ca69c91fb8d5bd7603b1be04ccfcdd3c630a4.png",
    "duration": "3 hours",
    "p": {
     "1": 208,
     "2": 416,
     "4": 832
    }
   },
   {
    "slug": "rafting-day-trip-beginner-friendly",
    "title": "Rafting Day Trip--Beginner Friendly",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dfa89436ff8e96f4830472e0d3616c4f83f224af54aa6422f1218242424df6ac.png",
    "duration": "8 hours",
    "p": {
     "1": 494,
     "2": 572,
     "4": 858
    }
   }
  ]
 },
 {
  "city": "khasab",
  "name": "Khasab",
  "country": "oman",
  "count": 20,
  "slugs": {
   "best": "best-tours-in-khasab",
   "direct": "should-i-book-khasab-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-khasab"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "khasab-half-day-dhow-cruise-dolphin-watching",
    "title": "Khasab: Half-Day Dhow Cruise, Dolphin Watching, & Snorkeling",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ded5cebd50874fc4c6142138a4b4682eb0b366b81a7495e211792d99824c143e.jpeg",
    "duration": "3.5 hours",
    "p": {
     "1": 48,
     "2": 95,
     "4": 189
    }
   },
   {
    "slug": "musandam-zip-line-entry-ticket",
    "title": "Musandam: Zip Line Entry Ticket",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a2c3849fe86f8ead2018a9582a1b2cc81e29465b75da3a6f77810795b87a1f1e.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 83,
     "2": 166,
     "4": 331
    }
   },
   {
    "slug": "khasab-city-tour-with-khasab-fort",
    "title": "Khasab: City Tour With Khasab Fort",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e22fe6d13276.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 182,
     "2": 182,
     "4": 273
    }
   },
   {
    "slug": "from-musandam-6-hours-diving-experience-in-khasab",
    "title": "From Musandam: 6-Hours Diving Experience in Khasab",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e9171b02ba050f65d406e7d125e45a5163d4fdb852fb87926ee944f31fd8402c.jpg",
    "duration": "6 hours",
    "p": {
     "1": 306,
     "2": 611,
     "4": 1222
    }
   },
   {
    "slug": "from-khasab-half-day-mountain-safari-to-jabel",
    "title": "From Khasab: Half-Day Mountain Safari to Jabel Harim",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e23057593639.jpeg",
    "duration": "3.5 hours",
    "p": {
     "1": 350,
     "2": 350,
     "4": 525
    }
   }
  ]
 },
 {
  "city": "nizwa",
  "name": "Nizwa",
  "country": "oman",
  "count": 19,
  "slugs": {
   "best": "best-tours-in-nizwa",
   "direct": "should-i-book-nizwa-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-nizwa"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "nizwa-alaqur-cultural-cart-tour",
    "title": "Nizwa: Alaqur cultural cart tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3282318fefdc5713fd1643de4c3f98eebef6d4d8fdac7aa5c01ba7758b626a03.jpg",
    "duration": "35 minutes",
    "p": {
     "1": 25,
     "2": 50,
     "4": 99
    }
   },
   {
    "slug": "shared-nizwa-jebel-shamscastle-nizwa-fort-guided",
    "title": "Shared Nizwa: Jebel Shams,Castle & Nizwa Fort Guided Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2989e3f9830e7eef4f82a76c897b72ad549573fb783ceadabe05db25078d79f3.png",
    "duration": "9 hours",
    "p": {
     "1": 142,
     "2": 284,
     "4": 567
    }
   },
   {
    "slug": "nizwa-jebel-akhdar-green-mountain-tour",
    "title": "Nizwa, Jebel Akhdar: Green Mountain tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6c390be1a8065f23f333f271d5af91d84d971a9f11a24373a5504a2a10b4006d.png",
    "duration": "8 hours",
    "p": {
     "1": 239,
     "2": 478,
     "4": 717
    }
   },
   {
    "slug": "nizwa-souq-nizwa-fort-bahla-fort-jabrin-castle",
    "title": "Nizwa Souq, Nizwa Fort, Bahla Fort & Jabrin Castle",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2742aa724a5a5fa30f5d26f20e79e4608d400008357e545d8a97cd084789fe7.png",
    "duration": "7.5 hours",
    "p": {
     "1": 546,
     "2": 598,
     "4": 962
    }
   },
   {
    "slug": "nizwa-guided-heritage-and-culture-tour",
    "title": "Nizwa: Guided Heritage and Culture Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b13edd84e57915c8a25e0e3835f20af9e9dff9d77d1cf2b14828f08512b14829.jpg",
    "duration": "5 hours",
    "p": {
     "1": 637,
     "2": 637,
     "4": 956
    }
   }
  ]
 },
 {
  "city": "shymkent",
  "name": "Shymkent",
  "country": "kazakhstan",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-shymkent",
   "direct": "should-i-book-shymkent-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-shymkent"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "shymkent-private-city-tour-by-car-with-local-guide",
    "title": "Shymkent: Private City Tour by Car with Local Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a5e0b8ef9d8c8d6ae6094d9ec75924364606c5844964050d4b76a6ea88db90e0.jpg",
    "duration": "5 hours",
    "p": {
     "1": 182,
     "2": 182,
     "4": 273
    }
   },
   {
    "slug": "from-shymkent-all-inclusive-one-day-turkistan-tour",
    "title": "From Shymkent: All-Inclusive One-Day Turkistan Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9e1b23ef2deed17e9d55c88d8cc6ff0437b5ac78be7c07507af9656803388517.png",
    "duration": "1 day",
    "p": {
     "1": 262,
     "2": 524,
     "4": 1047
    }
   },
   {
    "slug": "from-shymkent-turkestan-and-otrar-day-tour-with",
    "title": "From Shymkent: Turkestan and Otrar Day Tour with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/427d4228b0bddca533cf8a5a5ba2b67fe9428ddaa3fcc1ef3910df0eaed24873.jpg",
    "duration": "9 hours",
    "p": {
     "1": 445,
     "2": 515,
     "4": 890
    }
   },
   {
    "slug": "from-shymkent-day-trip-to-aksu-canyon-tian-shan",
    "title": "From Shymkent: Day Trip to Aksu Canyon & Tian Shan Mountains",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ea8d33d24e755fa89498f1a5b71940a3dae9ea8343208440daf5b5474d6dad5.jpeg",
    "duration": "1 day",
    "p": {
     "1": 459,
     "2": 531,
     "4": 796
    }
   }
  ]
 },
 {
  "city": "haifa",
  "name": "Haifa",
  "country": "israel",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-haifa",
   "direct": "should-i-book-haifa-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-haifa"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "from-haifa-guided-day-trip-to-nazareth-and-sea",
    "title": "From Haifa: Guided Day Trip to Nazareth and Sea of Galilee",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/62ea75aa47e1d.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 156,
     "2": 312,
     "4": 624
    }
   },
   {
    "slug": "haifa-ashdod-port-haifa-and-acre-excursion",
    "title": "Haifa & Ashdod port: Haifa and Acre Excursion",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b0b3581c469fe0c07f6d73c3671f705788653d3f34aa740f80cbd4c5e2fc17ef.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 286,
     "2": 572,
     "4": 1144
    }
   },
   {
    "slug": "haifa-bahai-gardens-german-colony-mediterranean",
    "title": "Haifa: Bahai Gardens, German Colony & Mediterranean Views",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/649df316a7b93.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 439,
     "2": 439,
     "4": 658
    }
   },
   {
    "slug": "israel-coastal-tour-discover-israels-coastal",
    "title": "Israel Coastal Tour Discover Israel's Coastal Cities",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6383a9e86db2f30fbf07d3cee5e975928becbf994da6789cb9fba9639c90ad34.jpeg",
    "duration": "10 hours",
    "p": {
     "1": 501,
     "2": 1001,
     "4": 2002
    }
   }
  ]
 },
 {
  "city": "nong-khiaw",
  "name": "Nong Khiaw",
  "country": "laos",
  "count": 19,
  "slugs": {
   "best": "best-tours-in-nong-khiaw",
   "direct": "should-i-book-nong-khiaw-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-nong-khiaw"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "nong-khiaw-camping-adventure-tour",
    "title": "Nong khiaw: Trekking To Camping Above The Clouds",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0473771284d1c734ed851f0d9724f7d32ac00c49842ffc51ec504c055badeec.jpeg",
    "duration": "18 hours",
    "p": {
     "1": 45,
     "2": 89,
     "4": 177
    }
   },
   {
    "slug": "nong-khiaw-muang-ngoi-view-point-water-fall-and",
    "title": "Nong Khiaw: Muang Ngoi, View Point, Water Fall and Kayaking",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/45dcfcdbf34207f8bc4334b1662e8a3a42070f4475aa01a916989143c84582a1.jpg",
    "duration": "8 hours",
    "p": {
     "1": 46,
     "2": 91,
     "4": 182
    }
   },
   {
    "slug": "nong-khiaw-fishing-kayaking-and-picnic-adventure",
    "title": "Nong Khiaw: Fishing, Kayaking, and Picnic Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0d2ce225baa66c45fb6d1684640f5c1e8b9eddb1be257795e23a78da70402dd8.jpeg",
    "duration": "6.5 hours",
    "p": {
     "1": 85,
     "2": 169,
     "4": 338
    }
   },
   {
    "slug": "nong-khiaw-2-days-trekking-tribal-village-sopjam",
    "title": "Nong Khiaw: 2 Days Trekking tribal village Sopjam & Muang Ngoi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2665255a490a5496293dfdf5c03c844208da097f8c254172be863d97e570dd28.jpg",
    "duration": "2 days",
    "p": {
     "1": 104,
     "2": 208,
     "4": 416
    }
   },
   {
    "slug": "luang-prabang-nong-khiaw-camping-village",
    "title": "Luang prabang: Nong khiaw Camping &Village tour,waterfall",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3313c3470f41bab4989abc67316ac9efd87c3016a3c8d8b68be87318b24be9e5.jpg",
    "duration": "2 days",
    "p": {
     "1": 104,
     "2": 208,
     "4": 416
    }
   }
  ]
 },
 {
  "city": "samarkand",
  "name": "Samarkand",
  "country": "uzbekistan",
  "count": 212,
  "slugs": {
   "best": "best-tours-in-samarkand",
   "direct": "should-i-book-samarkand-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-samarkand"
  },
  "miss": [
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "samarkand-kyzylkum-desert-overnight-yurt-camp",
    "title": "Samarkand: Kyzylkum Desert Overnight Yurt Camp Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4e136509562565603965bffc74dccb9fb8ef133d241d650787a29f9974525559.png",
    "duration": "2 days",
    "p": {
     "1": 3,
     "2": 6,
     "4": 12
    }
   },
   {
    "slug": "cooking-plov-1-meal-in-samarkand-visit-baking",
    "title": "COOKING PLOV +1 meal in Samarkand, Visit baking bread",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/55565508af2b046ee242ead8e0451192f474034f695e29a4315d528b41470754.jpg",
    "duration": "5 hours",
    "p": {
     "1": 62,
     "2": 123,
     "4": 245
    }
   },
   {
    "slug": "samarkand-traditional-suzani-embroidery-workshop",
    "title": "Samarkand: Traditional Suzani Embroidery Workshop Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b8d742292e2d57e600c812c3089d96e3fe366e1e5e9130c396907cdc8ce54c4a.jpg",
    "duration": "2.5 hours",
    "p": {
     "1": 117,
     "2": 221,
     "4": 390
    }
   },
   {
    "slug": "samarkand-private-sightseeing-day-tour",
    "title": "Samarkand: Private Sightseeing Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/640d1feed7d6c.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 219,
     "2": 221,
     "4": 332
    }
   },
   {
    "slug": "samarkand-2-day-desert-yurt-camp-camel-ride-tour",
    "title": "Samarkand: 2-Day Desert Yurt Camp & Camel Ride Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8162150340cdf1c96dca7043c1311384c6fb22bcd95c5461b17cfb00bbd49871.jpg",
    "duration": "2 days",
    "p": {
     "1": 416,
     "2": 520,
     "4": 936
    }
   }
  ]
 },
 {
  "city": "khiva",
  "name": "Khiva",
  "country": "uzbekistan",
  "count": 89,
  "slugs": {
   "best": "best-tours-in-khiva",
   "direct": "should-i-book-khiva-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-khiva"
  },
  "miss": [
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "khiva-historical-monuments-guided-walking-tour",
    "title": "Khiva: Historical Monuments Guided Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2da87a27c74d49d0267b2f70e2c43e6abc7c86c9727666467775dac9a2c6fc50.png",
    "duration": "3.5 hours",
    "p": {
     "1": 26,
     "2": 52,
     "4": 104
    }
   },
   {
    "slug": "khiva-itchan-kala-walk-and-a-hands-on-wood",
    "title": "Khiva: Itchan Kala Walk and a Hands-On Wood Carving Workshop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/63ff3fde4f6e14e905305105522c9c6283da8078932c481c4d7e515200047f32.jpg",
    "duration": "2.5 hours",
    "p": {
     "1": 91,
     "2": 182,
     "4": 338
    }
   },
   {
    "slug": "day-trip-from-khiva-to-six-ancient-fortresses",
    "title": "Day Trip from Khiva to six ancient fortresses",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c995f9562d233939ea6772d0abc052b372ae195a3fef4d056ca1d2d8316eccf4.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 163,
     "2": 163,
     "4": 325
    }
   },
   {
    "slug": "moynaq-aral-sea-ship-cemetery-tour",
    "title": "Moynaq: Aral Sea Ship Cemetery Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f461eb0b229433b4545b4fb48bbd1d653b97aa468634a0a99f00fc09b32e423d.jpg",
    "duration": "14 hours",
    "p": {
     "1": 249,
     "2": 249,
     "4": 497
    }
   },
   {
    "slug": "from-khiva-to-nukus-2-day-trip-with-yurt",
    "title": "From Khiva to Nukus 2-Day Trip with Yurt Stay & Fortresses",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2df0a90c77c6473c49d6a22e2631fca8cfa095d83ea712415136d9ae06453360.jpg",
    "duration": "2 days",
    "p": {
     "1": 507,
     "2": 754
    }
   }
  ]
 },
 {
  "city": "malacca",
  "name": "Malacca",
  "country": "malaysia",
  "count": 11,
  "slugs": {
   "best": "best-tours-in-malacca",
   "direct": "should-i-book-malacca-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-malacca"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "bayou-lagoon-water-park-melaka-admission-ticket",
    "title": "Bayou Lagoon Water Park Melaka Admission Ticket",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1498654/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 3,
     "2": 6,
     "4": 11
    }
   },
   {
    "slug": "melaka-upside-down-house-gallery-entry-ticket",
    "title": "Melaka : Upside Down House Gallery Entry Ticket",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1498782/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 15,
     "2": 30,
     "4": 60
    }
   },
   {
    "slug": "melaka-rempah-routes-food-tour-with-15-tastings",
    "title": "Melaka: Rempah Routes Food Tour with 15+ Tastings",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1209075/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 75,
     "2": 149,
     "4": 297
    }
   },
   {
    "slug": "johor-bahru-legolandairporthotel-to-melaka",
    "title": "Johor Bahru (Legoland/Airport/Hotel) to Melaka",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-804106/img0/1600.webp",
    "duration": "2.5 hours",
    "p": {
     "1": 271,
     "2": 271,
     "4": 305
    }
   },
   {
    "slug": "malacca-day-trip-river-cruise-trishaw-nyonya-lunch",
    "title": "Malacca Day Trip: River Cruise, Trishaw & Nyonya Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1304040/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 491,
     "2": 778,
     "4": 1555
    }
   }
  ]
 },
 {
  "city": "gyumri",
  "name": "Gyumri",
  "country": "armenia",
  "count": 10,
  "slugs": {
   "best": "best-tours-in-gyumri",
   "direct": "should-i-book-gyumri-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-gyumri"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "make-your-own-gyumri-door-at-varem-marem-studio",
    "title": "Make Your Own Gyumri Door at Varem Marem Studio",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ca970e99e5f660cef2c258690bc88d0d201335b827f0b051f7625d447c3c2395.jpeg",
    "duration": "40 minutes",
    "p": {
     "1": 18,
     "2": 36,
     "4": 71
    }
   },
   {
    "slug": "professional-armenian-costume-photo-shoot",
    "title": "Professional Armenian Costume Photo Shoot",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4e21afd619413258d35a494737ffba2d78c1626fdea1144852f09ade0a611c38.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 59,
     "2": 91,
     "4": 182
    }
   },
   {
    "slug": "gyumri-gurdjieff-tour-with-childhood-home-and",
    "title": "Gyumri: Gurdjieff Tour with Childhood Home and Cemetery",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1b62f98419b12996a845e0e52bca9d72b603f1d41380b8d338fec5a7c5a1af4a.png",
    "duration": "3 hours",
    "p": {
     "1": 104,
     "2": 260,
     "4": 780
    }
   },
   {
    "slug": "northern-gyumri-armenian-cooking-class-with-a",
    "title": "Northern Gyumri: Armenian Cooking Class with a Local Family",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1327ba12564ab6f5bbb69532e0946f6aa9632407941899be9e9b2da3c855b76b.jpg",
    "duration": "5 hours",
    "p": {
     "1": 202,
     "2": 728,
     "4": 2340
    }
   },
   {
    "slug": "from-yerevan-gyumri-private-tour-with-pottery",
    "title": "From Yerevan: Gyumri Private Tour with Pottery Workshop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ec97c4dab3211332cf432627bbd261c6afacbe0b89fb378d12ac72b73f47d563.jpg",
    "duration": "10 hours",
    "p": {
     "1": 500,
     "2": 572,
     "4": 858
    }
   }
  ]
 },
 {
  "city": "astana",
  "name": "Astana",
  "country": "kazakhstan",
  "count": 14,
  "slugs": {
   "best": "best-tours-in-astana",
   "direct": "should-i-book-astana-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-astana"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "astana-airport-tse-premium-private-door-to-door",
    "title": "Astana Airport (TSE): Premium Private Door-to-Door Transfer",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c9ecde1200c7ded01f932de544eebd757152edf0175a8d67c00d64cb983e4224.jpg",
    "duration": "1 hour",
    "p": {
     "1": 51,
     "2": 51,
     "4": 76
    }
   },
   {
    "slug": "astana-city-tour-landmarks-by-night-with-a",
    "title": "Astana City Tour: Landmarks by Night with a Certified Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/95ba6de3d97cfcc047803f822b385fdc4dbbf08d5595e5bc1b9d6a5f7aff984e.jpg",
    "duration": "4 hours",
    "p": {
     "1": 78,
     "2": 128,
     "4": 208
    }
   },
   {
    "slug": "astana-private-guided-cultural-city-tour-with",
    "title": "Astana: Private Guided Cultural City Tour with Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c27a88c06dd689f367dc366fe0dfd1bd1bbfddf06efc798c42a4f854d389d93d.png",
    "duration": "8 hours",
    "p": {
     "1": 281,
     "2": 336,
     "4": 567
    }
   },
   {
    "slug": "nura-river-sunset-horse-riding-stargazing",
    "title": "Nura River: Sunset Horse Riding, Stargazing & Overnight Stay",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/10def5f97242e9ab5813c6efef5f4bce2e22d5412d7a5c6d6678babef3537a2f.jpg",
    "duration": "12 hours",
    "p": {
     "1": 585,
     "2": 1053,
     "4": 1820
    }
   },
   {
    "slug": "astana-private-2-day-tour-of-astana-burabay",
    "title": "Astana: Private 2-Day Tour of Astana & Burabay National Park",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/64faf45abec07c0eff820f3f8ed6be30a59da8d560a6ade3c2f7dabe7c2d89e9.jpeg",
    "duration": "2 days",
    "p": {
     "1": 649,
     "2": 934,
     "4": 1401
    }
   }
  ]
 },
 {
  "city": "eilat",
  "name": "Eilat",
  "country": "israel",
  "count": 7,
  "slugs": {
   "best": "best-tours-in-eilat",
   "direct": "should-i-book-eilat-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-eilat"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "eilat-2-hour-glass-bottom-boat-tour",
    "title": "Eilat: 2-Hour Glass-Bottom Boat Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/63c11e1c57ac5.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 32,
     "2": 63,
     "4": 126
    }
   },
   {
    "slug": "eilat-mountains-sunset-jeep-adventure-to-mount",
    "title": "Eilat Mountains: Sunset Jeep Adventure to Mount Joash",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e18a87d9241f.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 89,
     "2": 177,
     "4": 353
    }
   },
   {
    "slug": "from-eilat-timna-park-guided-jeep-tour",
    "title": "From Eilat: Timna Park Guided Jeep Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e18bbf3985c0.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 110,
     "2": 219,
     "4": 437
    }
   },
   {
    "slug": "eliat-coral-reef-snorkeling-trip-with-instructor",
    "title": "Eliat: Coral Reef Snorkeling Trip with Instructor",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5cf27c269bf9a.jpeg",
    "duration": "1.5 hours",
    "p": {
     "1": 140,
     "2": 280,
     "4": 560
    }
   }
  ]
 },
 {
  "city": "lumbini",
  "name": "Lumbini",
  "country": "nepal",
  "count": 20,
  "slugs": {
   "best": "best-tours-in-lumbini",
   "direct": "should-i-book-lumbini-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-lumbini"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "nepal-luxury-trips-and-restricted-area-permit",
    "title": "Nepal: Luxury Trips and Restricted Area Permit Info Center",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f3e2c6a1bd0c0bd3981c4511b439610b416fab5b1669f4d9f60f6d58ce09f2e1.jpg",
    "duration": "1 hour",
    "p": {
     "1": 11,
     "2": 22,
     "4": 43
    }
   },
   {
    "slug": "lumbini-guided-day-tour-to-buddhas-birthplace",
    "title": "Lumbini: Guided Day Tour to Buddha's Birthplace",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eb70d1e873150178.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 124,
     "2": 124,
     "4": 212
    }
   },
   {
    "slug": "best-lumbini-day-tour",
    "title": "Best Lumbini Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/109a6ffb5e75b395d6801bc35607e66773cc8c37347aa286a8ec880d5107688d.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 234,
     "2": 260,
     "4": 416
    }
   },
   {
    "slug": "from-gorakhpur-kushinagar-and-lumbini-buddhist",
    "title": "From Gorakhpur: Kushinagar and Lumbini Buddhist Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c92d0aeb1a01d094c34515e85cdd21f4131c023bae2d9a79dd6ba137b006bb6.jpg",
    "duration": "4 days",
    "p": {
     "1": 1180,
     "2": 1261,
     "4": 2002
    }
   },
   {
    "slug": "nepal-16-day-tarai-wildlife-tour-in-search-of",
    "title": "Nepal: 16-Day Tarai Wildlife Tour in Search of Bengal Tigers",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe79592c2f18e1488d4c85c9c117215e6c50c514a32a55935da9c939b67aa7e8.jpg",
    "duration": "16 days",
    "p": {
     "1": 2807,
     "2": 5613,
     "4": 11225
    }
   }
  ]
 },
 {
  "city": "mestia",
  "name": "Mestia",
  "country": "georgia",
  "count": 25,
  "slugs": {
   "best": "best-tours-in-mestia",
   "direct": "should-i-book-mestia-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mestia"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "heshkili-swing-mountain-view-with-georgian-tea",
    "title": "Heshkili Swing & Mountain View with Georgian Tea Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/368c88b80355b2bc24dc1137f56e86a247b9515cd285e2a7c0e73abf6ad1c5b4.png",
    "duration": "1.5 hours",
    "p": {
     "1": 37,
     "2": 73,
     "4": 146
    }
   },
   {
    "slug": "mestia-chalaadi-glacier-guided-hike-with-views",
    "title": "Mestia: Chalaadi Glacier Guided Hike with Views",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9aa7611c1644e735132e0506b0abf250124ed45eebd3d907220b8b047dbeaac4.jpg",
    "duration": "7 hours",
    "p": {
     "1": 182,
     "2": 364,
     "4": 546
    }
   },
   {
    "slug": "batumi-scenic-private-transfer-to-mestia-with",
    "title": "Batumi: Scenic Private Transfer to Mestia with Enguri Dam",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/37b7faacad0e91d3c6ededa1b70da3c5cc6113c7b04d04c34de3676c947da3bb.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 338,
     "2": 338,
     "4": 507
    }
   },
   {
    "slug": "mestia-private-transfer-to-kazbegi-with-enguri",
    "title": "Mestia: Private Transfer to Kazbegi with Enguri Dam Stop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8008a8d7259f4ce2330a4e6b1099a88e350b2fd7e772f25270e458e2b0999f48.jpg",
    "duration": "8 hours",
    "p": {
     "1": 572,
     "2": 572,
     "4": 858
    }
   },
   {
    "slug": "tbilisi-mestia-private-transfer-with-enguri-dam",
    "title": "Tbilisi: Mestia Private Transfer with Enguri Dam Stop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd4db170a1b909af859cd45c29049f067e0c1af522f4763c1472c910feb62f61.jpg",
    "duration": "9 hours",
    "p": {
     "1": 643,
     "2": 643,
     "4": 965
    }
   }
  ]
 },
 {
  "city": "pakse",
  "name": "Pakse",
  "country": "laos",
  "count": 17,
  "slugs": {
   "best": "best-tours-in-pakse",
   "direct": "should-i-book-pakse-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-pakse"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "pakse-immersive-tasting-of-5-fair-trade-organic",
    "title": "Pakse: Immersive tasting of 5 (fair-trade organic) coffees from the Bolaven Plateau",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d41359b98bf9ffdd114fac090f9203e23fbec1b000a9a28106c608c1cc876246.jpg",
    "duration": "2 hours",
    "p": {
     "1": 7,
     "2": 13,
     "4": 26
    }
   },
   {
    "slug": "pakse-4000-islands-bike-tour-with-boat-cruise",
    "title": "Pakse: 4000 Islands Bike Tour with Boat Cruise",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/00943bb0ccdb92d85b7fcb3dae7d9b2eb5869bd71dde911abd70e30f04a94aaa.jpg",
    "duration": "5.5 hours",
    "p": {
     "1": 224,
     "2": 224,
     "4": 399
    }
   },
   {
    "slug": "pakse-discover-the-3-vats-of-champasak-with-local",
    "title": "Paksé: Discover the 3 Vats of Champasak with Local Guide and Snack",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/abd361e38c8a8c5f9943b2be311f7d08581bcf4b1605077697be7aebfb50f1a7.jpg",
    "duration": "6 hours",
    "p": {
     "1": 312,
     "2": 312,
     "4": 468
    }
   },
   {
    "slug": "in-pakse-private-tour-of-the-unesco-listed-vat",
    "title": "In Pakse: Private tour of the UNESCO-listed Vat Phou Temple with a local guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f0482e32cafbc04a48cc765a8181e100dc075757fc968557453b157c3c678103.jpg",
    "duration": "6 hours",
    "p": {
     "1": 455,
     "2": 468,
     "4": 702
    }
   },
   {
    "slug": "laos-full-day-jeep-tour-mystic-mountain-coffee",
    "title": "Laos: Full Day Jeep Tour & Mystic Mountain Coffee Farm",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3763907d5d906ace9b142d004eac53a472b1789811a65c7a5a644064ec077b23.jpg",
    "duration": "7 hours",
    "p": {
     "1": 481,
     "2": 562,
     "4": 843
    }
   }
  ]
 },
 {
  "city": "medina",
  "name": "Medina",
  "country": "saudi-arabia",
  "count": 31,
  "slugs": {
   "best": "best-tours-in-medina",
   "direct": "should-i-book-medina-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-medina"
  },
  "miss": [
   "direct",
   "cost",
   "best"
  ],
  "picks": [
   {
    "slug": "medina-battle-of-uhud-tour-at-sayyid-al-shuhada",
    "title": "Medina: Battle of Uhud Tour at Sayyid al-Shuhada Square",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/32a61535efc28fb0fda5abf3f733ab381d96e9d82d9c122173859fee8cd0b34c.jpeg",
    "duration": "1 hour",
    "p": {
     "1": 4,
     "2": 8,
     "4": 16
    }
   },
   {
    "slug": "prophets-mosque-walking-tour-with-historic-hejaz",
    "title": "Prophet’s Mosque Walking Tour with Historic Hejaz Railway",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cfb6e4403bc3898ea1618b93ee13f2fe97b810ea67ec67efaf031ec16557c8fe.jpg",
    "duration": "3 hours",
    "p": {
     "1": 124,
     "2": 247,
     "4": 494
    }
   },
   {
    "slug": "from-madinah-half-day-ziarah-tour",
    "title": "From Madinah: Half-Day Ziarah Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/46eedac0a22ebb878e14c22808e41d556026d5b9944f5546c5601a8cfb356414.png",
    "duration": "4 hours",
    "p": {
     "1": 218,
     "2": 435,
     "4": 869
    }
   },
   {
    "slug": "madinah-historic-mosques-al-hai-project-tour",
    "title": "Madinah: Historic Mosques & Al-Hai Project Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d9efa928aa6fd09984cddf35e212ddab9d83edee3636b26dd90656b541f258f9.jpg",
    "duration": "5 hours",
    "p": {
     "1": 427,
     "2": 427,
     "4": 640
    }
   },
   {
    "slug": "madinah-heritage-tour-of-jabal-ayr-old-mughaisilah",
    "title": "Madinah: Heritage Tour of Jabal Ayr & Old Mughaisilah",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/586910786fb85d2bfafcf4533de720aa8d5fac37d26b218cd8be1b1d72456f7f.jpg",
    "duration": "4 hours",
    "p": {
     "1": 596,
     "2": 596,
     "4": 894
    }
   }
  ]
 },
 {
  "city": "tashkent",
  "name": "Tashkent",
  "country": "uzbekistan",
  "count": 243,
  "slugs": {
   "best": "best-tours-in-tashkent",
   "direct": "should-i-book-tashkent-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-tashkent"
  },
  "miss": [
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "2-day-sentob-village-homestay-guided-hike",
    "title": "2-Day Sentob Village Homestay & Guided Hike",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/583923536f4518918110006b0db6832bf6c2eae1d8b2b6094bdb80a8ed246f2f.jpg",
    "duration": "2 days",
    "p": {
     "1": 3,
     "2": 6,
     "4": 12
    }
   },
   {
    "slug": "from-tashkent-chimgan-mountain-hike-charvak-lake",
    "title": "From Tashkent: Chimgan Mountain Hike & Charvak Lake Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/623bf9899ce423c5235fe08ff599e46c352c0e79e766f5d1dbb6e212128ce6f2.jpg",
    "duration": "7 hours",
    "p": {
     "1": 89,
     "2": 177,
     "4": 354
    }
   },
   {
    "slug": "tashkent-private-city-tour-with-old-city-hazrati",
    "title": "Tashkent: Private City Tour with Old City & Hazrati Imam",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/acd05206bb422fb300c62b14cdd36a6c3d6f386d0c53c1fbbadb2f3839a89e60.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 195,
     "2": 195,
     "4": 390
    }
   },
   {
    "slug": "from-tashkent-cross-border-day-trip-to-khujand",
    "title": "From Tashkent: Cross-Border Day Trip to Khujand, Tajikistan",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/16d37400e76000dfdb5d85284587e620fd786bbb60009760ec5ce7163b87682d.jpg",
    "duration": "1 day",
    "p": {
     "1": 389,
     "2": 518,
     "4": 1035
    }
   },
   {
    "slug": "from-tashkent-ferghana-valley-2-day-tour-with",
    "title": "From Tashkent: Ferghana Valley 2-Day Tour with Classes",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4d292a9abcebd54febc13e96652ac1ae44583b1efeccc99a019d8a2f68c5603c.jpg",
    "duration": "2 days",
    "p": {
     "1": 1118,
     "2": 1716,
     "4": 2912
    }
   }
  ]
 },
 {
  "city": "bukhara",
  "name": "Bukhara",
  "country": "uzbekistan",
  "count": 96,
  "slugs": {
   "best": "best-tours-in-bukhara",
   "direct": "should-i-book-bukhara-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-bukhara"
  },
  "miss": [
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "3-day-kyzylkum-desert-nuratau-mountains-experience",
    "title": "3-Day Kyzylkum Desert & Nuratau Mountains Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8dcb99194c903291f0033ab01f136c6ba346f1762ec902be667fb742ffde0237.png",
    "duration": "3 days",
    "p": {
     "1": 3,
     "2": 6,
     "4": 12
    }
   },
   {
    "slug": "dinner-and-folklore-show-at-divan-begi-madrasah",
    "title": "Dinner and Folklore Show at Divan Begi Madrasah in Bukhara",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/abcd4bf25bfa121b13e755d25d13b464cbc3812802abd0e20425c5cc124dbec0.jpg",
    "duration": "1 hour",
    "p": {
     "1": 85,
     "2": 169,
     "4": 338
    }
   },
   {
    "slug": "bukhara-city-tour-with-hotel-pickup-and-drop-off",
    "title": "Bukhara: City Tour with Hotel Pickup and Drop-off",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c65951deb9815af04c333c6f47fa9d9f635ccc0034fba4f19e93334d16793c7.jpg",
    "duration": "6 hours",
    "p": {
     "1": 132,
     "2": 147,
     "4": 220
    }
   },
   {
    "slug": "from-bukhara-to-gijduvan-pottery-workshop-and",
    "title": "From Bukhara to Gijduvan: Pottery Workshop and Cultural Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cfd37acb01765faa974561ee2ba342604c18a5c02fe5cc536f5ac11eb7f6bf97.jpg",
    "duration": "4.5 hours",
    "p": {
     "1": 221,
     "2": 442,
     "4": 676
    }
   },
   {
    "slug": "bukharasamarkand-2-day-aydarkul-lake-yurt-camp",
    "title": "Bukhara~Samarkand: 2-Day Aydarkul Lake, Yurt Camp & Camel Safari",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/452438056880fd25f0a3a323150bc090e15c7fb589ca2f826a7f70dbb1874a6d.png",
    "duration": "2 days",
    "p": {
     "1": 337,
     "2": 455,
     "4": 910
    }
   }
  ]
 },
 {
  "city": "dilijan",
  "name": "Dilijan",
  "country": "armenia",
  "count": 11,
  "slugs": {
   "best": "best-tours-in-dilijan",
   "direct": "should-i-book-dilijan-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-dilijan"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "dilijan-acol-estate-tour-juice-tasting-with",
    "title": "Dilijan: ACOL Estate Tour & Juice Tasting with Pastries",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/09b05ccfb1b534514ab4072b65ec21b71a2cfd36d75da4234d662997828cc82c.png",
    "duration": "1 hour",
    "p": {
     "1": 17,
     "2": 33,
     "4": 65
    }
   },
   {
    "slug": "dilijan-acol-estate-tour-wine-tasting-3-wines",
    "title": "Dilijan: ACOL Estate Tour & Wine Tasting - 3 Wines",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d3db7f631c3f7850b1cf9f645b7241b12dc211140e361eb74fd9f3b8a6a0909.jpg",
    "duration": "1.5 hours",
    "p": {
     "1": 38,
     "2": 76,
     "4": 152
    }
   },
   {
    "slug": "make-your-own-creative-armenian-sweet-gata",
    "title": "Make Your Own Creative Armenian Sweet-gata",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5b3e71744ee4c841.jpeg",
    "duration": "2.5 hours",
    "p": {
     "1": 112,
     "2": 123,
     "4": 184
    }
   },
   {
    "slug": "visit-molokans-the-amish-of-the-caucasus",
    "title": "Visit Molokans: The Amish of the Caucasus․",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0b86a6de288c707e1fa206960fe9b450497afe69ec6d2e8ae908ca97ead3538c.jpg",
    "duration": "9 hours",
    "p": {
     "1": 429,
     "2": 442,
     "4": 884
    }
   },
   {
    "slug": "dimats-mountain-hike-with-waterfall-guide",
    "title": "Dimats Mountain Hike with Waterfall & Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d654e94a34ee2c0e63b2b2e6656b7bc6301c6a01b510304862d29a94daf6c2b2.jpg",
    "duration": "7 hours",
    "p": {
     "1": 559,
     "2": 1118,
     "4": 2236
    }
   }
  ]
 },
 {
  "city": "sheki",
  "name": "Sheki",
  "country": "azerbaijan",
  "count": 9,
  "slugs": {
   "best": "best-tours-in-sheki",
   "direct": "should-i-book-sheki-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-sheki"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "from-sheki-sheki-old-town-walking-tour",
    "title": "From Sheki: Sheki Old Town Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e9465a8f27634e0043ccfd2ece808ec6e8e2ac831eee20baead6484e24a63ba4.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 71,
     "2": 89,
     "4": 167
    }
   },
   {
    "slug": "sheki-unesco-heritage-and-hiking-tour-with-guide",
    "title": "Sheki: UNESCO Heritage and Hiking Tour with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/be37b92d386fdedf6cfbe3e53632fffe635e8b06049088cef173e960ea1904f9.jpg",
    "duration": "8 hours",
    "p": {
     "1": 117,
     "2": 234,
     "4": 468
    }
   },
   {
    "slug": "from-baku-sheki-shamakhi-and-kish-day-trip",
    "title": "From Baku: Sheki, Shamakhi, and Kish Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/74b420f808aea116f82cd3760c79c995e3009adf15dcd0bdb14f6ea8cf61fef3.jpeg",
    "duration": "14 hours",
    "p": {
     "1": 246,
     "2": 246,
     "4": 369
    }
   },
   {
    "slug": "from-sheki-oghuz-and-zaqatala-2-day-tour",
    "title": "From Sheki: Oghuz and Zaqatala 2-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/25e2a229dd1fcf6045aaff919044c3dc38ecfe255cc491d72c93d3835db8fe49.jpg",
    "duration": "2 days",
    "p": {
     "1": 419,
     "2": 419,
     "4": 628
    }
   },
   {
    "slug": "from-baku-2-day-sheki-mountain-village-experience",
    "title": "From Baku: 2-Day Sheki Mountain Village Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8b8723cd44be15f403e38339640e8fcdb040d21dc66e3b630df5ddae7680e5a5.jpeg",
    "duration": "2 days",
    "p": {
     "1": 556,
     "2": 556,
     "4": 833
    }
   }
  ]
 },
 {
  "city": "kazbegi",
  "name": "Kazbegi",
  "country": "georgia",
  "count": 25,
  "slugs": {
   "best": "best-tours-in-kazbegi",
   "direct": "should-i-book-kazbegi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kazbegi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kazbegi-freshly-prepared-lunch-box-with-hotel",
    "title": "Kazbegi: Freshly Prepared Lunch Box with Hotel Delivery",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1494b8707fa8127cd95a36fcbda56483621c8c6ae0a54b2f7c1c3e92169e65ec.jpeg",
    "duration": "15 minutes",
    "p": {
     "1": 24,
     "2": 47,
     "4": 94
    }
   },
   {
    "slug": "private-public-horse-trek-with-local-horseman-in",
    "title": "Private & Public Horse Trek with Local Horseman in Kazbegi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6c0921e394292e781725d0a6281bb5ce142617125456a522add83d0f93f9e9e9.jpeg",
    "duration": "1.5 hours",
    "p": {
     "1": 73,
     "2": 146,
     "4": 292
    }
   },
   {
    "slug": "from-stepantsminda-kazbegi-group-trip-4x4-trip",
    "title": "From Stepantsminda: Kazbegi group trip 4x4 Trip with Driver",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/51a766c4bb71c98887d6049f35f9a4a3899e8cadf4c558258b0e7e92a999a3ea.png",
    "duration": "3 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 585
    }
   },
   {
    "slug": "from-kazbegi-truso-and-sno-valley-with-driver",
    "title": "From Kazbegi: Truso and Sno Valley with Driver",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f3cf6a51d4dee92e0cfbed9b09334bc280cf560cd26590ad35a83fc5c09da3ae.jpg",
    "duration": "2 days",
    "p": {
     "1": 264,
     "2": 264,
     "4": 395
    }
   },
   {
    "slug": "private-day-trip-to-stepantsminda-kazbegi",
    "title": "Private day trip to Stepantsminda, Kazbegi Mountains & Sno",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3be469f51f7ef921.jpeg",
    "duration": "1 day",
    "p": {
     "1": 569,
     "2": 611,
     "4": 917
    }
   }
  ]
 },
 {
  "city": "wadi-rum",
  "name": "Wadi Rum",
  "country": "jordan",
  "count": 36,
  "slugs": {
   "best": "best-tours-in-wadi-rum",
   "direct": "should-i-book-wadi-rum-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-wadi-rum"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "2h-jeep-tour-morning-or-sunset-wadi-rum-desert",
    "title": "2H Jeep Tour Morning or Sunset Wadi Rum Desert Highlights",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5c4ffd51558dd3f1.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 37,
     "2": 73,
     "4": 146
    }
   },
   {
    "slug": "wadi-rum-white-desert-jeep-tour-with-bedouin-tea",
    "title": "Wadi Rum: White Desert Jeep Tour with Bedouin Tea Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f21f5673a009f4ef2747a69188a646eb04427d131d48d62c125e5de83ddaeb7f.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 65,
     "2": 130,
     "4": 260
    }
   },
   {
    "slug": "from-wadi-rum-jeep-tour-with-overnight-desert",
    "title": "From Wadi Rum: Jeep Tour with Overnight Desert Camping",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3d364b13e2a8f386cc598b5bf3eec562e85491bb05be5405b12da3f8cf81ad43.jpg",
    "duration": "1 day",
    "p": {
     "1": 92,
     "2": 184,
     "4": 368
    }
   },
   {
    "slug": "wadi-rum-full-day-camel-tour",
    "title": "Wadi Rum Full Day Camel Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/640991fc06d72.jpeg",
    "duration": "1 day",
    "p": {
     "1": 115,
     "2": 229,
     "4": 420
    }
   },
   {
    "slug": "wadi-rum-white-desert-overnight-safari-with-meals",
    "title": "Wadi Rum: White Desert Overnight Safari with Meals",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3b254ee59530462b1d1c809d8a79f3cd576591bcfd1c0b3dee9c649ef1908e14.jpeg",
    "duration": "1 day",
    "p": {
     "1": 287,
     "2": 496,
     "4": 878
    }
   }
  ]
 },
 {
  "city": "mecca",
  "name": "Mecca",
  "country": "saudi-arabia",
  "count": 33,
  "slugs": {
   "best": "best-tours-in-mecca",
   "direct": "should-i-book-mecca-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mecca"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "makkah-museum-of-ancient-crafts-ticket-3000",
    "title": "Makkah: Museum of Ancient Crafts Ticket & 3,000+ Artifacts",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dcc0de25e09e877b8134b9da5586b6632399a014a621f144eba692eaead75c54.jpg",
    "duration": "2 hours",
    "p": {
     "1": 6,
     "2": 12,
     "4": 23
    }
   },
   {
    "slug": "makkah-tour-in-prophet-muhammads-footsteps",
    "title": "Makkah: Tour in Prophet Muhammad's Footsteps",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/780b233a5bbdb7ca095030abe222001b5ca14f6564c0d9ebb2c3f654400cb4af.png",
    "duration": "3 hours",
    "p": {
     "1": 130,
     "2": 130,
     "4": 195
    }
   },
   {
    "slug": "mecca-a-tour-of-the-historic-ain-zubaydah-with",
    "title": "Mecca: A tour of the historic Ain Zubaydah with a guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e72ff16b880b26301fc22cfcf39ef15707b4d1b447c4c616518d015090f7bb58.jpg",
    "duration": "3 hours",
    "p": {
     "1": 380,
     "2": 380,
     "4": 570
    }
   },
   {
    "slug": "mecca-kaaba-cover-complex-two-holy-mosques",
    "title": "Mecca: Kaaba Cover Complex, Two Holy Mosques Exhibition Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/42fced591193f26e9773e8ac0a49d133b9724564472b26c2bae263875f7245c1.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 423,
     "2": 494,
     "4": 741
    }
   },
   {
    "slug": "mecca-kiswah-stories-tour-with-perfume-workshop",
    "title": "Mecca: Kiswah Stories Tour with Perfume Workshop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d83e5d462ea4c5451391ecaa80955cc068f46823056ed403bf8fa433c873db82.jpg",
    "duration": "5 hours",
    "p": {
     "1": 693,
     "2": 693,
     "4": 1373
    }
   }
  ]
 },
 {
  "city": "kuwait-city",
  "name": "Kuwait City",
  "country": "kuwait",
  "count": 10,
  "slugs": {
   "best": "best-tours-in-kuwait-city",
   "direct": "should-i-book-kuwait-city-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kuwait-city"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kwi-kuwait-international-airport-lounge-access",
    "title": "KWI Kuwait International Airport Lounge Access",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a273898c039f3ec1291a34c92f7283f12621aa119e6fb97ccef6beb8bc2e7def.png",
    "duration": "3 hours",
    "p": {
     "1": 41,
     "2": 81,
     "4": 162
    }
   },
   {
    "slug": "half-day-licensed-tours-in-kuwait-city-desert",
    "title": "Half Day licensed Tours in Kuwait City & Desert Pick&DropOff",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9e82076bb2f32408fed6b8695124493f91d71a2ea8a827e7aab5af34e9f80b0f.jpg",
    "duration": "5 hours",
    "p": {
     "1": 72,
     "2": 143,
     "4": 286
    }
   },
   {
    "slug": "kuwait-city-private-tour-with-a-local-guide",
    "title": "Kuwait City: Private Tour with a Local Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/41ca76d2b8769af7003e0e2ba4251288b2ebc011fac3f82c20ec1032040c09e5.jpg",
    "duration": "6 hours",
    "p": {
     "1": 194,
     "2": 388,
     "4": 676
    }
   },
   {
    "slug": "kuwait-city-full-day-private-tour",
    "title": "Kuwait City Full day private tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/54c527a282d1e9f5b761c603b72e78290ef209667dba719c71c31ea5fe1e3c15.jpg",
    "duration": "20 minutes",
    "p": {
     "1": 208,
     "2": 416,
     "4": 832
    }
   },
   {
    "slug": "kuwait-day-night-skyline-tour-with-local-food-tea",
    "title": "Kuwait: Day &Night Skyline Tour With Local Food & Tea",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/89d020c2e752489d88535eeae4cf0a26098dbf56110db710b10c6fb3292b51d8.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 241,
     "2": 481,
     "4": 962
    }
   }
  ]
 },
 {
  "city": "bhaktapur",
  "name": "Bhaktapur",
  "country": "nepal",
  "count": 48,
  "slugs": {
   "best": "best-tours-in-bhaktapur",
   "direct": "should-i-book-bhaktapur-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-bhaktapur"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "everest-base-camp-gokyo-lake-helicopter-landing",
    "title": "Everest Base Camp & Gokyo Lake: Helicopter Landing Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b827f92a40a269936a96f0051d55f49fe904d0efdd95242e1746f81345e702bc.jpeg",
    "duration": "7 hours",
    "p": {
     "1": 4,
     "2": 8,
     "4": 16
    }
   },
   {
    "slug": "bhaktapur-pottery-workshop-kings-curd-and-bhajan",
    "title": "Bhaktapur: Pottery Workshop, King's Curd, and Bhajan Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1522e5cb03319b61ffe1e610df731e770a12782a286a8fb00b649c1b853766f2.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 123,
     "2": 164,
     "4": 246
    }
   },
   {
    "slug": "time-travelers-day-out-changunarayan-bhaktapur",
    "title": "Time Traveler’s Day Out: Changunarayan & Bhaktapur",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7c44b7e2ba0fd67bf1cdb29df1f721e827f442e9d34f26057f1082451389ea1c.jpg",
    "duration": "8 hours",
    "p": {
     "1": 181,
     "2": 216,
     "4": 354
    }
   },
   {
    "slug": "3-nights-4-days-chitwan-national-park-with-tower",
    "title": "3 Nights 4 Days Chitwan National Park with Tower Night Stay",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ecbca812e9c02632.jpeg",
    "duration": "4 days",
    "p": {
     "1": 552,
     "2": 1045,
     "4": 2089
    }
   },
   {
    "slug": "best-of-nepal-tour-10-days-exclusive",
    "title": "Best of Nepal Tour - 10 days Exclusive",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c4ec6b1d500c378.jpeg",
    "duration": "10 days",
    "p": {
     "1": 1218,
     "2": 2436,
     "4": 4871
    }
   }
  ]
 },
 {
  "city": "kutaisi",
  "name": "Kutaisi",
  "country": "georgia",
  "count": 90,
  "slugs": {
   "best": "best-tours-in-kutaisi",
   "direct": "should-i-book-kutaisi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kutaisi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kutaisi-multi-religious-heritage-walking-tour",
    "title": "Kutaisi: Multi-Religious Heritage Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/892f53fa89fad295c302150622a1bc25aed1fa640fce0a50776bdaa274b03aba.jpg",
    "duration": "2 hours",
    "p": {
     "1": 13,
     "2": 26,
     "4": 52
    }
   },
   {
    "slug": "kutaisi-chiatura-katskhi-pillar-mgvimevi",
    "title": "Kutaisi: Chiatura, Katskhi Pillar & Mgvimevi Monastery Tour✅",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8950c01f21eb364290c99624cda89c1aa75bfa9cacaa1fc4d3d99ea7715197ae.jpg",
    "duration": "7.5 hours",
    "p": {
     "1": 50,
     "2": 99,
     "4": 198
    }
   },
   {
    "slug": "from-kutaisi-didgori-mtskheta-chronicles-tbilisi",
    "title": "From Kutaisi: Didgori, Mtskheta, Chronicles, Tbilisi & More",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7f250d30b29dfc751c3ab10cd88ba2628982f1fe65ece8a48fa771d762184029.png",
    "duration": "15 hours",
    "p": {
     "1": 94,
     "2": 188,
     "4": 375
    }
   },
   {
    "slug": "kutaisi-gelati-motsameta-bagrati-cathedral-tour",
    "title": "Kutaisi: Gelati, Motsameta & Bagrati Cathedral Tour ✅",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b9426c4ca9020e638a11158a27fbf501e20e2c3d63abe4d646e2c3e8c20548b0.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 195,
     "2": 195,
     "4": 195
    }
   },
   {
    "slug": "tbilisi-kutaisi-private-transfer",
    "title": "Tbilisi ⇄ Kutaisi Private Transfer",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/439ce0a44d11370dd46a10b41e6a2e2dcbb6e12f83e54fd8d42d412726a00567.jpg",
    "duration": "3 hours",
    "p": {
     "1": 389,
     "2": 389,
     "4": 779
    }
   }
  ]
 },
 {
  "city": "mirissa",
  "name": "Mirissa",
  "country": "sri-lanka",
  "count": 155,
  "slugs": {
   "best": "best-tours-in-mirissa",
   "direct": "should-i-book-mirissa-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mirissa"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "mirissa-guided-sea-turtle-snorkelling-coral-reef",
    "title": "Mirissa: Guided Sea Turtle Snorkelling Coral Reef Discovery",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1490402/img0/1600.webp",
    "duration": "2 hours",
    "p": {
     "1": 19,
     "2": 38,
     "4": 75
    }
   },
   {
    "slug": "mirissa-mangrove-kayak-safari-with-wildlife-bird",
    "title": "Mirissa: Mangrove Kayak Safari with Wildlife & Bird watching",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1188705/img0/1600.webp",
    "duration": "1 hour",
    "p": {
     "1": 62,
     "2": 110,
     "4": 218
    }
   },
   {
    "slug": "mirissa-epic-night-snorkel-safari-gopro-video",
    "title": "Mirissa: Epic Night Snorkel Safari & GoPro video",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1434312/img0/1600.webp",
    "duration": "2 hours",
    "p": {
     "1": 136
    }
   },
   {
    "slug": "mirissa-whale-dolphin-turtle-snorkeling-and",
    "title": "Mirissa: Whale Dolphin Turtle, Snorkeling, and Fishing Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1472873/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 273,
     "2": 545,
     "4": 1090
    }
   },
   {
    "slug": "mirissa-luxury-sailing-boat-dolphin-and-whale",
    "title": "Mirissa: Luxury Sailing Boat Dolphin and Whale Watching",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-819232/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 591,
     "2": 1113,
     "4": 2225
    }
   }
  ]
 },
 {
  "city": "bentota",
  "name": "Bentota",
  "country": "sri-lanka",
  "count": 74,
  "slugs": {
   "best": "best-tours-in-bentota",
   "direct": "should-i-book-bentota-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-bentota"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bentota-fun-banana-boat-ride-with-ocean-splashes",
    "title": "Bentota: Fun Banana Boat Ride with Ocean Splashes",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1332733/img0/1600.webp",
    "duration": "30 minutes",
    "p": {
     "1": 21,
     "2": 42,
     "4": 82
    }
   },
   {
    "slug": "from-bentota-private-colombo-city-sightseeing-tour",
    "title": "From Bentota: Private Colombo City Sightseeing Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1473942/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 93,
     "2": 186,
     "4": 372
    }
   },
   {
    "slug": "bentota-river-safari-temple-turtle-hatchery-brief",
    "title": "Bentota River Safari, Temple, Turtle Hatchery & Brief Garden",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1329561/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 167,
     "2": 177,
     "4": 298
    }
   },
   {
    "slug": "bentota-to-udawalawe-national-park-elephant",
    "title": "Bentota to Udawalawe National Park Elephant Safari Day Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1254100/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 338,
     "2": 440,
     "4": 879
    }
   },
   {
    "slug": "bentota-surfing-lesson-with-instructor-and",
    "title": "Bentota: Surfing Lesson with Instructor and Equipment",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1117626/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 423,
     "2": 676,
     "4": 1352
    }
   }
  ]
 },
 {
  "city": "ha-long",
  "name": "Ha Long",
  "country": "vietnam",
  "count": 303,
  "slugs": {
   "best": "best-tours-in-ha-long",
   "direct": "should-i-book-ha-long-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-ha-long"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bus-limo-hanoi-to-ha-long-scenic-drive-by-local-operator",
    "title": "Bus/Limo Hanoi to Ha Long Scenic Drive by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/bus-limo-hanoi-to-ha-long-scenic-drive-by-local-operator/img0/1600.webp",
    "duration": "3.5 hours",
    "p": {
     "1": 14,
     "2": 27,
     "4": 54
    }
   },
   {
    "slug": "cat-ba-island-and-lan-ha-bay-day-trip-with-cruise",
    "title": "Cat Ba Island and Lan Ha Bay Day Trip with Cruise",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-and-lan-ha-bay-day-trip-with-cruise/img0/1600.webp",
    "duration": "6.5 hours",
    "p": {
     "1": 73,
     "2": 146,
     "4": 291
    }
   },
   {
    "slug": "2-day-ninh-binh-and-ha-long-bay-all-inclusive",
    "title": "2-Day Ninh Binh and Ha Long Bay - All-Inclusive",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/2-day-ninh-binh-and-ha-long-bay-all-inclusive/img0/1600.webp",
    "duration": "2 days",
    "p": {
     "1": 178,
     "2": 365,
     "4": 730
    }
   },
   {
    "slug": "ha-long-bay-luxury-voyage-2-day-1-night-or-3-day-2-night-6-star-yacht",
    "title": "Ha Long Bay Luxury Voyage: 2-Day 1-Night or 3-Day 2-Night 6-Star Yacht",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-luxury-voyage-2-day-1-night-or-3-day-2-night-6-star-yacht/img0/1600.webp",
    "duration": "2 days",
    "p": {
     "1": 335,
     "2": 671,
     "4": 1341
    }
   },
   {
    "slug": "lan-ha-bay-halong-6-star-cruise-balcony-bathtub-pool-3-days",
    "title": "Lan Ha Bay/Halong 6-Star Cruise Balcony, Bathtub, Pool: 3 Days",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200560/asiabylocals/tours/lan-ha-bay-halong-6-star-cruise-balcony-bathtub-pool-3-days/img0.jpg",
    "duration": "3 days",
    "p": {
     "1": 509,
     "2": 1019,
     "4": 2038
    }
   }
  ]
 },
 {
  "city": "langkawi",
  "name": "Langkawi",
  "country": "malaysia",
  "count": 174,
  "slugs": {
   "best": "best-tours-in-langkawi",
   "direct": "should-i-book-langkawi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-langkawi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "langkawi-1-hour-private-mangrove-kilim-geoforest",
    "title": "Langkawi: 1 Hour Private Mangrove Kilim Geoforest Boat Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1268435/img0/1600.webp",
    "duration": "1 hour",
    "p": {
     "1": 17,
     "2": 33,
     "4": 114
    }
   },
   {
    "slug": "langkawi-cycling-culture-half-day-tour",
    "title": "Langkawi Cycling Culture half day Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-502364/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 87,
     "2": 173,
     "4": 345
    }
   },
   {
    "slug": "langkawi-private-city-highlights-underwater-world",
    "title": "Langkawi: Private City Highlights & Underwater World Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f693e8006ddfa3bc9f7f3ecc6c306d7b677e5b686ee09c8d8b9403daa254ba73.png",
    "duration": "6 hours",
    "p": {
     "1": 152,
     "2": 303,
     "4": 605
    }
   },
   {
    "slug": "langkawi-private-kilim-mangrove-boat-tour-two",
    "title": "Langkawi: Private Kilim Mangrove Boat Tour & Two Face Beach",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1377396/img0/1600.webp",
    "duration": "2.5 hours",
    "p": {
     "1": 281,
     "2": 475,
     "4": 948
    }
   },
   {
    "slug": "langkawi-jet-ski-tour-unesco-kilim-geopark-free",
    "title": "Langkawi: Jet Ski Tour UNESCO Kilim Geopark Free Video",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-686602/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 462,
     "2": 462,
     "4": 922
    }
   }
  ]
 },
 {
  "city": "salalah",
  "name": "Salalah",
  "country": "oman",
  "count": 93,
  "slugs": {
   "best": "best-tours-in-salalah",
   "direct": "should-i-book-salalah-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-salalah"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "authentic-arabian-horse-trek-salalah-coastal",
    "title": "Authentic Arabian Horse Trek: Salalah Coastal Heritage",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4db3302bb590f9867c21412c7d02afac1a6a247e00e89b559b12ea1f450a439a.jpg",
    "duration": "30 minutes",
    "p": {
     "1": 41,
     "2": 73,
     "4": 146
    }
   },
   {
    "slug": "khareef-fd-west-salalah-mughsail-waves-iftalqout",
    "title": "Khareef FD West Salalah: Mughsail Waves & Iftalqout Village",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cfeed6ef0dc81638cf84906a36320b4e7ccb57b57717387ed2c6d90d586223f1.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 121,
     "2": 241,
     "4": 481
    }
   },
   {
    "slug": "salalah-flyboard-experience",
    "title": "Salalah: Flyboard Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d51d155529d991f85ad41daee7bd697c1f47ee5cfc3d8f6849f981fc5493ac76.jpeg",
    "duration": "20 minutes",
    "p": {
     "1": 172,
     "2": 344,
     "4": 687
    }
   },
   {
    "slug": "overnight-desert-adventure-4wd-luxury-safari-in",
    "title": "Overnight Desert Adventure: 4WD Luxury Safari in Salalah",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5a9cff8350c63cf89b685fca928c53a8aa3406ded0b495030cad544f949cff74.jpeg",
    "duration": "1 day",
    "p": {
     "1": 283,
     "2": 566,
     "4": 1131
    }
   },
   {
    "slug": "full-day-tour-west-of-salalah-hidden-gems-and",
    "title": "Full Day Tour: West of Salalah hidden gems and rocky beaches",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe8aafbd9f56d20e22563051eaa78fb2b13e0c9ede793a5cd8938fa2473c325c.jpg",
    "duration": "7 hours",
    "p": {
     "1": 455,
     "2": 468,
     "4": 702
    }
   }
  ]
 },
 {
  "city": "pokhara",
  "name": "Pokhara",
  "country": "nepal",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-pokhara",
   "direct": "should-i-book-pokhara-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-pokhara"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "pokhara-sarangkot-sunrise-lakeside-and-pagoda-tour",
    "title": "Pokhara: Sarangkot Sunrise, Lakeside, and Pagoda Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd4ace4f1ed569bed2f3f934f3e042179ea6bb814262f000ba4fca820dede0fa.jpg",
    "duration": "9 hours",
    "p": {
     "1": 12,
     "2": 24,
     "4": 47
    }
   },
   {
    "slug": "pokhara-zipline-and-skyscreamer-swing-combo",
    "title": "Pokhara: Zipline and Skyscreamer Swing Combo",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/27f34a2ad45f17c35c6ab2a8e30c777e71f16d16281327f3c7053674c8842f73.jpg",
    "duration": "2 hours",
    "p": {
     "1": 101,
     "2": 201,
     "4": 401
    }
   },
   {
    "slug": "pokhara-paragliding-with-a-half-day-of-hiking",
    "title": "Pokhara: Paragliding with a Half-day of Hiking",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c1f27d1ffac2044db58e546ce35a38e308deb41db03e956da1452f5e8f87688c.jpg",
    "duration": "8 hours",
    "p": {
     "1": 230,
     "2": 415,
     "4": 742
    }
   },
   {
    "slug": "pokhara-3-day-ghandruk-village-trek-with-guide",
    "title": "Pokhara: 3-Day Ghandruk Village Trek with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f7d3c9f5a6cd1134f641f3566314fd252458c5caf2573a4cd88d068cfea15647.jpg",
    "duration": "3 days",
    "p": {
     "1": 466,
     "2": 931,
     "4": 1862
    }
   },
   {
    "slug": "pokhara-mulde-hidden-lake-annapurna-base-camp",
    "title": "Pokhara: Mulde Hidden Lake, Annapurna Base Camp Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29e77f0b455057667df6bdfcb63de677248045b33ee0abf301de03898346d64e.jpg",
    "duration": "9 days",
    "p": {
     "1": 1015,
     "2": 1748,
     "4": 3142
    }
   }
  ]
 },
 {
  "city": "batumi",
  "name": "Batumi",
  "country": "georgia",
  "count": 62,
  "slugs": {
   "best": "best-tours-in-batumi",
   "direct": "should-i-book-batumi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-batumi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "batumi-jet-ski-boat-ride-and-parasailing",
    "title": "Batumi: Jet Ski, Boat Ride, and Parasailing Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cb06fe188e6a85be79153ef01a03552b718c123dbccd51a1a64c53bc40769ea.jpg",
    "duration": "3 hours",
    "p": {
     "1": 13,
     "2": 26,
     "4": 52
    }
   },
   {
    "slug": "batumi-martvili-canyon-prometheus-cave-day-trip",
    "title": "Batumi: Martvili Canyon & Prometheus Cave Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e3b01fc735ff8725.jpeg",
    "duration": "10 hours",
    "p": {
     "1": 80,
     "2": 159,
     "4": 286
    }
   },
   {
    "slug": "batumi-morning-walking-tour",
    "title": "Batumi: Morning Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0ad68f8634ebed057a15eba3974a4929e80d2674861ec502029b756b3f1d452.jpg",
    "duration": "4 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 585
    }
   },
   {
    "slug": "machakhela-gorge-wine-tour-with-lunch-from-batumi",
    "title": "Machakhela Gorge Wine Tour with Lunch From Batumi",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/37210636fd0b4eed9fe953848004e15ca3754794be45b246277abfb3926996a4.jpg",
    "duration": "6 hours",
    "p": {
     "1": 198,
     "2": 395,
     "4": 790
    }
   },
   {
    "slug": "batumi-exploring-botanical-garden-family-wine",
    "title": "Batumi: Exploring Botanical Garden + Family Wine Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0d1424e664102801.jpeg",
    "duration": "4.5 hours",
    "p": {
     "1": 366,
     "2": 512,
     "4": 848
    }
   }
  ]
 },
 {
  "city": "hoi-an",
  "name": "Hoi An",
  "country": "vietnam",
  "count": 322,
  "slugs": {
   "best": "best-tours-in-hoi-an",
   "direct": "should-i-book-hoi-an-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-hoi-an"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "coconut-basket-boat-ride-by-hangcoconut-in-hoi-an",
    "title": "Coconut Basket Boat Ride by Hangcoconut in Hoi An",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/coconut-basket-boat-ride-by-hangcoconut-in-hoi-an/img0/1600.webp",
    "duration": "Flexible",
    "p": {
     "1": 6,
     "2": 8,
     "4": 17
    }
   },
   {
    "slug": "marble-mountain-am-phu-cave-lady-buddha-tour",
    "title": "Marble Mountain, Am Phu Cave-Lady Buddha Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/marble-mountain-am-phu-cave-lady-buddha-tour/img0/1600.webp",
    "duration": "Flexible",
    "p": {
     "1": 33,
     "2": 67,
     "4": 133
    }
   },
   {
    "slug": "traditional-vietnamese-calligraphy-class-in-oldtown-in-hoi-an",
    "title": "Traditional Vietnamese Calligraphy Class in Oldtown in Hoi An",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201699/asiabylocals/tours/traditional-vietnamese-calligraphy-class-in-oldtown-in-hoi-an/img0.jpg",
    "duration": "2 hours",
    "p": {
     "1": 48,
     "2": 95,
     "4": 191
    }
   },
   {
    "slug": "vietnamese-calligraphy-workshop-and-tea-ceremony",
    "title": "Vietnamese Calligraphy Workshop and Tea Ceremony",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/vietnamese-calligraphy-workshop-and-tea-ceremony/img0/1600.webp",
    "duration": "3.5 hours",
    "p": {
     "1": 86,
     "2": 156,
     "4": 312
    }
   },
   {
    "slug": "secret-cocktail-experience-in-hoi-an",
    "title": "Secret Cocktail Experience in Hoi An",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/secret-cocktail-experience-in-hoi-an/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 159,
     "2": 159,
     "4": 317
    }
   }
  ]
 },
 {
  "city": "da-nang",
  "name": "Da Nang",
  "country": "vietnam",
  "count": 188,
  "slugs": {
   "best": "best-tours-in-da-nang",
   "direct": "should-i-book-da-nang-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-da-nang"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "tandoori-naan-bread-making-class-in-da-nang",
    "title": "Tandoori Naan Bread-Making Class in Da Nang",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/tandoori-naan-bread-making-class-in-da-nang/img0/1600.webp",
    "duration": "Flexible",
    "p": {
     "1": 3,
     "2": 7,
     "4": 14
    }
   },
   {
    "slug": "rafting-tour-with-lunch-or-dinner-in-da-nang",
    "title": "Rafting Tour with Lunch or Dinner in Da Nang",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/rafting-tour-with-lunch-or-dinner-in-da-nang/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 32,
     "2": 63,
     "4": 127
    }
   },
   {
    "slug": "ba-na-hills-tour-with-golden-bridge-and-lunch",
    "title": "Ba Na Hills Tour with Golden Bridge and Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-tour-with-golden-bridge-and-lunch/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 62,
     "2": 62,
     "4": 125
    }
   },
   {
    "slug": "golden-bridge-sunset-and-night-all-inclusive-in-da-nang",
    "title": "Golden Bridge Sunset and Night All-Inclusive in Da Nang",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201365/asiabylocals/tours/golden-bridge-sunset-and-night-all-inclusive-in-da-nang/img0.jpg",
    "duration": "10 hours",
    "p": {
     "1": 102,
     "2": 205,
     "4": 410
    }
   },
   {
    "slug": "private-hue-day-trip-with-imperial-via-hai-van-pass",
    "title": "Private Hue Day Trip with Imperial Via Hai Van Pass",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-hue-day-trip-with-imperial-via-hai-van-pass/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 187,
     "2": 198,
     "4": 270
    }
   }
  ]
 },
 {
  "city": "baghdad",
  "name": "Baghdad",
  "country": "iraq",
  "count": 31,
  "slugs": {
   "best": "best-tours-in-baghdad",
   "direct": "should-i-book-baghdad-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-baghdad"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "baghdad-kadhimiya-sunrise-tour-airport-pickup",
    "title": "Baghdad: Kadhimiya Sunrise Tour & Airport Pickup & Breakfast",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8d4163a81d23317a34fd0de1b5ba357eb2552955effcc6dce1b4057769db01b.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 130,
     "2": 258,
     "4": 515
    }
   },
   {
    "slug": "from-baghdad-babylon-and-borsippa-day-tour",
    "title": "From Baghdad: Babylon and Borsippa Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/695004b4c7b1c084b075ebb12bf8f293debdd3c1ac2ffd2237975a1d9d7e6094.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 325,
     "2": 325
    }
   },
   {
    "slug": "from-baghdad-3-day-tour-includes-lalish-tample-al",
    "title": "From Baghdad: 3-Day Tour includes Lalish Tample & Al-Qosh",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2508acdaee8d9fa53f3627d46f5bcf0760a91b4c0c07bc85547a6734e257ec4e.jpeg",
    "duration": "3 days",
    "p": {
     "1": 585,
     "2": 585,
     "4": 878
    }
   },
   {
    "slug": "baghdad-2-day-guided-tour-luxury-hotel",
    "title": "Baghdad: 2-Day Guided Tour - Luxury Hotel Accommodation",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e6e4dcf897e1c19c6a578167e4f5aead503a786b7602e23eca967aede6710f1f.jpeg",
    "duration": "2 days",
    "p": {
     "1": 982,
     "2": 982,
     "4": 1963
    }
   },
   {
    "slug": "from-baghdad-8-day-iraq-pilgrimage-tour",
    "title": "From Baghdad: 8-Day Iraq Pilgrimage Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3e34cdc74295d585c796c9a13f77cb7ecc9f6c9901c131eaea6172be7d4770a8.jpeg",
    "duration": "8 days",
    "p": {
     "1": 2600,
     "2": 2600,
     "4": 3900
    }
   }
  ]
 },
 {
  "city": "beirut",
  "name": "Beirut",
  "country": "lebanon",
  "count": 16,
  "slugs": {
   "best": "best-tours-in-beirut",
   "direct": "should-i-book-beirut-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-beirut"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bey-beirut-rafic-hariri-international-ahlein",
    "title": "BEY Beirut Rafic Hariri International Ahlein Lounge Access",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/adddc25f0d9697f0b64722dae057a92107d4f3804f2a5a17f0ba0dfa9deb7352.png",
    "duration": "3 hours",
    "p": {
     "1": 56,
     "2": 112,
     "4": 224
    }
   },
   {
    "slug": "chouf-mountains-mousa-mir-amin-castles-tour",
    "title": "Chouf Mountains: Mousa & Mir Amin Castles Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d000c29419308225501a60da14d9535a8b429873595d085f156b0102dfa27204.jpg",
    "duration": "8 hours",
    "p": {
     "1": 182,
     "2": 364,
     "4": 728
    }
   },
   {
    "slug": "from-beirut-baalbek-anjar-ksara-private-full-day",
    "title": "From Beirut: Baalbek, Anjar & Ksara Private Full-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cff1d0af013443509beb8ae6a044f487fa1f87b2ba8278f79332399cef33308d.jpg",
    "duration": "10 hours",
    "p": {
     "1": 324,
     "2": 415,
     "4": 623
    }
   },
   {
    "slug": "mount-lebanon-nature-and-spirituality-tour",
    "title": "Mount Lebanon Nature and Spirituality Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/98627edb1029290b43eb38f3610a066725f26d4f10aa9a1a33b4577204256562.jpeg",
    "duration": "7 hours",
    "p": {
     "1": 338,
     "2": 338,
     "4": 507
    }
   },
   {
    "slug": "beirut-private-motorcycle-tour-to-jeita-byblos",
    "title": "Beirut: Private Motorcycle Tour to Jeita, Byblos & Batroun",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/94c261bc5b485880a68b663f14c44bca67ef20186f5d236664e86e66248d5c63.jpg",
    "duration": "9 hours",
    "p": {
     "1": 389
    }
   }
  ]
 },
 {
  "city": "manama",
  "name": "Manama",
  "country": "bahrain",
  "count": 32,
  "slugs": {
   "best": "best-tours-in-manama",
   "direct": "should-i-book-manama-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-manama"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bah-manama-bahrain-international-airport-the",
    "title": "BAH Manama Bahrain International Airport The Pearl Lounge",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/db70d4f94bf0dd67ac808a2d81c1817a1c26e478c3ce35d9740f2ace8fca697b.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 69,
     "2": 138,
     "4": 276
    }
   },
   {
    "slug": "bahrain-pearling-path-tour-with-oyster-opening",
    "title": "Bahrain: Pearling Path Tour with Oyster Opening activity",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ccf270aae44e14ea92576ba1668fe68845b0783eeb70e7ed360e0de14bcbb466.jpg",
    "duration": "6 hours",
    "p": {
     "1": 117,
     "2": 234,
     "4": 468
    }
   },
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
   },
   {
    "slug": "unesco-bahrain-in-4-hours-pearls-forts-ancient",
    "title": "UNESCO Bahrain in 4 Hours: Pearls, Forts, Ancient Kingdoms",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/234e330ba814cace29dff5c0bf46fc44b9863105015da05624f33054ab1f9139.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 299,
     "2": 299,
     "4": 416
    }
   },
   {
    "slug": "bahrain-bahrain-airport-transit-tour-layover-tour",
    "title": "Bahrain: Bahrain Airport Transit Tour / Layover Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b35bca74e6a3f3b8.jpeg",
    "duration": "4.5 hours",
    "p": {
     "1": 585,
     "2": 780,
     "4": 1300
    }
   }
  ]
 },
 {
  "city": "nusa-penida",
  "name": "Nusa Penida",
  "country": "indonesia",
  "count": 140,
  "slugs": {
   "best": "best-tours-in-nusa-penida",
   "direct": "should-i-book-nusa-penida-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-nusa-penida"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "fast-boat-transfer-between-sanur-and-nusa-penida",
    "title": "Fast-Boat Transfer between Sanur and Nusa Penida",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/fast-boat-transfer-between-sanur-and-nusa-penida/img0/1600.webp",
    "duration": "30 minutes",
    "p": {
     "1": 11,
     "2": 23,
     "4": 45
    }
   },
   {
    "slug": "day-tour-nusa-penida-west-coast-sightseeing-nusa-penida",
    "title": "Day Tour Nusa Penida: West Coast Sightseeing (Nusa Penida)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/day-tour-nusa-penida-west-coast-sightseeing-nusa-penida/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 57,
     "2": 114,
     "4": 227
    }
   },
   {
    "slug": "kelingking-and-tembeling-beach-tour-in-nusa-penida",
    "title": "Kelingking and Tembeling Beach Tour in Nusa Penida",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/kelingking-and-tembeling-beach-tour-in-nusa-penida/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 144,
     "2": 197,
     "4": 242
    }
   },
   {
    "slug": "snorkeling-nusa-penida-expedition-4-point-nusa-penida",
    "title": "Snorkeling Nusa Penida Expedition 4 Point (Nusa Penida)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/snorkeling-nusa-penida-expedition-4-point-nusa-penida/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 241,
     "2": 241,
     "4": 482
    }
   },
   {
    "slug": "beyond-nusa-penida-2-day-secret-shores-and-manta-escape-nusa-penida",
    "title": "Beyond Nusa Penida: 2-Day Secret Shores and Manta Escape (Nusa Penida)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/beyond-nusa-penida-2-day-secret-shores-and-manta-escape-nusa-penida/img0/1600.webp",
    "duration": "2 days",
    "p": {
     "1": 406,
     "2": 406,
     "4": 813
    }
   }
  ]
 },
 {
  "city": "sigiriya",
  "name": "Sigiriya",
  "country": "sri-lanka",
  "count": 276,
  "slugs": {
   "best": "best-tours-in-sigiriya",
   "direct": "should-i-book-sigiriya-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-sigiriya"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "sigiriya-rock-safari-guided-tour",
    "title": "Sigiriya Lion Rock Hike & Minneriya National Park Safari",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-882767/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 3,
     "2": 162,
     "4": 285
    }
   },
   {
    "slug": "sigiriya-village-experience-with-lunch-canoe-tuk",
    "title": "Sigiriya Village Experience with Lunch, Canoe & Tuk-Tuk Ride",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1227491/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 73,
     "2": 97,
     "4": 160
    }
   },
   {
    "slug": "sigiriya-kayaking-wood-carving-experience-private",
    "title": "Sigiriya : Kayaking & Wood Carving Experience (Private Trip)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1372786/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 129,
     "2": 214,
     "4": 362
    }
   },
   {
    "slug": "sigiriya-sunrise-kayak-polonnaruwa-elephant",
    "title": "Sigiriya: Sunrise Kayak, Polonnaruwa, & Elephant Safari Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1340674/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 234,
     "2": 302,
     "4": 403
    }
   },
   {
    "slug": "srilanka-4-day-tour-with-accommodation-and",
    "title": "Srilanka : 4-Day Tour with Accommodation and Transport",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-874436/img0/1600.webp",
    "duration": "4 days",
    "p": {
     "1": 585,
     "2": 1169,
     "4": 2337
    }
   }
  ]
 },
 {
  "city": "kandy",
  "name": "Kandy",
  "country": "sri-lanka",
  "count": 499,
  "slugs": {
   "best": "best-tours-in-kandy",
   "direct": "should-i-book-kandy-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kandy"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kandyella-jewellery-making-workshop-pickup-and",
    "title": "Kandy/Ella: Jewellery Making Workshop + Pickup and Drop-off",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1136449/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 4,
     "2": 8,
     "4": 15
    }
   },
   {
    "slug": "kandy-dambulla-cave-temple-pidurangala-safari-tour",
    "title": "Kandy: Dambulla Cave Temple, Pidurangala, & Safari Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1239442/img0/1600.webp",
    "duration": "12 hours",
    "p": {
     "1": 43,
     "2": 85
    }
   },
   {
    "slug": "kandy-village-walk-cultural-experience-with",
    "title": "Kandy: Village walk, Cultural experience with Temple visits.",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-1335409/img0/1600.webp",
    "duration": "6 hours",
    "p": {
     "1": 107,
     "2": 214,
     "4": 426
    }
   },
   {
    "slug": "from-kandy-all-inclusive-nuwara-eliya-day-tour",
    "title": "From Kandy: All Inclusive Nuwara Eliya Day Tour with Lunch",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-515884/img0/1600.webp",
    "duration": "11 hours",
    "p": {
     "1": 271,
     "2": 322,
     "4": 575
    }
   },
   {
    "slug": "7-days-7-stories-sri-lanka-personalised-tour-all",
    "title": "7 Days 7 Stories Sri Lanka Personalised Tour - All inclusive",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sl-360165/img0/1600.webp",
    "duration": "7 days",
    "p": {
     "1": 879,
     "2": 947
    }
   }
  ]
 },
 {
  "city": "hiroshima",
  "name": "Hiroshima",
  "country": "japan",
  "count": 113,
  "slugs": {
   "best": "best-tours-in-hiroshima",
   "direct": "should-i-book-hiroshima-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-hiroshima"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "samurai-experience-short-plan-in-hiroshima",
    "title": "Samurai Experience Short Plan in Hiroshima",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/samurai-experience-short-plan-in-hiroshima/img0/1600.webp",
    "duration": "30 minutes",
    "p": {
     "1": 23,
     "2": 45,
     "4": 91
    }
   },
   {
    "slug": "miyajima-half-day-tour",
    "title": "Miyajima Half-Day Small-Group Island Tour from Hiroshima",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830551/asiabylocals/tours/hiroshima-miyajima-half-day-small-group-island-tour-from-hiroshima/img0.jpg",
    "duration": "4 hours",
    "p": {
     "1": 72,
     "2": 144,
     "4": 264
    }
   },
   {
    "slug": "hiroshima-evening-tour",
    "title": "Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 133,
     "2": 266,
     "4": 531
    }
   },
   {
    "slug": "hiroshima-nightlife-tour-eat-play-and-sing-like-a-local-by-local-operator",
    "title": "Hiroshima Nightlife Tour: Eat, Play and Sing Like a Local! by Local Operator",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-nightlife-tour-eat-play-and-sing-like-a-local-by-local-operator/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 227,
     "2": 227,
     "4": 453
    }
   },
   {
    "slug": "miyajima-private-itsukushima-shrine-and-island-nature-hiroshima",
    "title": "Miyajima Private: Itsukushima Shrine and Island Nature (Hiroshima)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/miyajima-private-itsukushima-shrine-and-island-nature-hiroshima/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 341,
     "2": 374,
     "4": 440
    }
   }
  ]
 },
 {
  "city": "abu-dhabi",
  "name": "Abu Dhabi",
  "country": "uae",
  "count": 180,
  "slugs": {
   "best": "best-tours-in-abu-dhabi",
   "direct": "should-i-book-abu-dhabi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-abu-dhabi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "abu-dhabi-heritage-village-guided-walking-tour",
    "title": "Abu Dhabi Heritage Village Guided Walking Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902378/asiabylocals/tours/abu-dhabi-heritage-village-guided-walking-tour/img1.jpg",
    "duration": "Flexible",
    "p": {
     "1": 18,
     "2": 35,
     "4": 71
    }
   },
   {
    "slug": "from-dubai-abu-dhabi-tour-with-sheikh-zayed-mosque",
    "title": "From Dubai: Abu Dhabi Tour with Sheikh Zayed Mosque",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-74721/img0/1600.webp",
    "duration": "10 hours",
    "p": {
     "1": 93,
     "2": 184,
     "4": 367
    }
   },
   {
    "slug": "half-day-abu-dhabi-guided-tour-with-airport-port",
    "title": "Half-Day Abu Dhabi Guided Tour With Airport & Port Pickup",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-883744/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 154,
     "2": 307,
     "4": 614
    }
   },
   {
    "slug": "louvre-abu-dhabi-express-tour-with-an-emirati-guid",
    "title": "Louvre Abu Dhabi Express Tour with an Emirati Guide",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1242780/img0/1600.webp",
    "duration": "1.5 hours",
    "p": {
     "1": 415,
     "2": 1105,
     "4": 2209
    }
   },
   {
    "slug": "abu-dhabi-louvre-museum-ticket-private-suv-transfe",
    "title": "Abu Dhabi: Louvre Museum Ticket & Private SUV Transfer",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/uae-1443733/img0/1600.webp",
    "duration": "6 hours",
    "p": {
     "1": 930,
     "2": 977,
     "4": 1069
    }
   }
  ]
 },
 {
  "city": "manila",
  "name": "Manila",
  "country": "philippines",
  "count": 213,
  "slugs": {
   "best": "best-tours-in-manila",
   "direct": "should-i-book-manila-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-manila"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "manila-city-aira-buffet-budget-friendly-filipino",
    "title": "Manila City: Aira Buffet Budget Friendly Filipino Dishes",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/48d0601988c64162d71145d106b16ff0c967cf86e9b98e2351924dd09f4557af.png",
    "duration": "3 hours",
    "p": {
     "1": 13,
     "2": 26,
     "4": 52
    }
   },
   {
    "slug": "manila-chinatown-night-tour-with-tuktuk-experience",
    "title": "Manila: Chinatown Night Tour with Tuktuk Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c667c07007d989e7a2e76670962282e20266e6dde9b75396cc5bcd43cccf2780.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 78,
     "2": 156,
     "4": 311
    }
   },
   {
    "slug": "manila-highlights-walking-tour-with-a-guide",
    "title": "Manila: Highlights Walking Tour with a Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2fdf6098dfcc052dbfe9b1249d17d54d062ee336cbb9d39d7f325bed16a5779.jpg",
    "duration": "3 hours",
    "p": {
     "1": 161,
     "2": 204,
     "4": 338
    }
   },
   {
    "slug": "manila-coffee-farm-tour-tasting-experience-in",
    "title": "Manila: Coffee Farm Tour & Tasting Experience in Tagaytay",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/41b59fb7ff848f74031853156fa59745b01adc7d6244f1244c7c71bc6390030a.jpg",
    "duration": "8 hours",
    "p": {
     "1": 345,
     "2": 647,
     "4": 1121
    }
   },
   {
    "slug": "from-manila-private-villa-escudero-day-tour-with",
    "title": "From Manila: Private Villa Escudero Day Tour with Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d412c62226db5a8a769ae42b19d9a02cb8a461e060acf5251f3e57aec947771.jpg",
    "duration": "9 hours",
    "p": {
     "1": 519,
     "2": 666,
     "4": 1332
    }
   }
  ]
 },
 {
  "city": "cebu",
  "name": "Cebu",
  "country": "philippines",
  "count": 437,
  "slugs": {
   "best": "best-tours-in-cebu",
   "direct": "should-i-book-cebu-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-cebu"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "coron-airport-transfer",
    "title": "Coron Airport Transfer",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ccc2f77c4837466a75db2610fcdf516fed0937d7cb0e1d0a7696356ec1dae399.jpg",
    "duration": "15 minutes",
    "p": {
     "1": 13,
     "2": 25,
     "4": 50
    }
   },
   {
    "slug": "bohol-chocolate-hills-tour-with-loboc-river",
    "title": "Bohol: Chocolate Hills Tour with Loboc River Cruise & Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/deca16fdf5dfd9b214d4f4101e3ae42cb466c4ea91ff1007880ef2c6ef259973.png",
    "duration": "8 hours",
    "p": {
     "1": 85,
     "2": 169,
     "4": 337
    }
   },
   {
    "slug": "cebu-airporthotel-to-moalboal-private-transfer",
    "title": "Cebu: Airport/Hotel to Moalboal Private Transfer",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ae095f790ffba5149a33d3e230f05a27bf2286e6fb08c3914d7c1fcdff203538.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 164,
     "2": 164,
     "4": 246
    }
   },
   {
    "slug": "cebu-moalboal-scuba-diving-sardines-run-pescador",
    "title": "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg",
    "duration": "8 hours",
    "p": {
     "1": 259,
     "2": 363,
     "4": 613
    }
   },
   {
    "slug": "coron-to-el-nido-3-day-and-2-night",
    "title": "Coron to El Nido: 3 Day and 2 Night Island Escape Expedition",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ea485066a6c444da0a1babb1f8ff9464bdfa8744e6e2e02a838d8d0ab0b61a34.jpeg",
    "duration": "3 days",
    "p": {
     "1": 429,
     "2": 858,
     "4": 1716
    }
   }
  ]
 },
 {
  "city": "jerusalem",
  "name": "Jerusalem",
  "country": "israel",
  "count": 52,
  "slugs": {
   "best": "best-tours-in-jerusalem",
   "direct": "should-i-book-jerusalem-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-jerusalem"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bethlehem-christian-jerusalem-in-russian",
    "title": "Bethlehem & Christian Jerusalem in Russian",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5c8e3e56949e9.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 94,
     "2": 188,
     "4": 375
    }
   },
   {
    "slug": "tel-aviv-jaffa-old-city-flea-market-food-and",
    "title": "Tel Aviv: Jaffa Old City & Flea Market Food and History Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79514ff34e5f14db.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 169,
     "2": 208,
     "4": 416
    }
   },
   {
    "slug": "full-day-bethlehem-and-dead-sea-relaxation-tour",
    "title": "Full-Day Bethlehem and Dead Sea Relaxation Tour -small group",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/711ead086892828e.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 635,
     "2": 1269,
     "4": 2537
    }
   },
   {
    "slug": "from-jerusalem-to-bethlehem-jordan-river-dead-sea",
    "title": "From Jerusalem to Bethlehem, Jordan River, Dead Sea.",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6179da5fa95c935.jpeg",
    "duration": "7 hours",
    "p": {
     "1": 1057,
     "2": 1057,
     "4": 1586
    }
   },
   {
    "slug": "jerusalem-jewish-heritage-tour-with-western-wall",
    "title": "Jerusalem: Jewish Heritage Tour with Western Wall Visit",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/184b99f415805cbe33132587cd4d84829db5c3642384d03cda2300fee1c11a7e.jpg",
    "duration": "7 hours",
    "p": {
     "1": 1299,
     "2": 1299,
     "4": 1949
    }
   }
  ]
 },
 {
  "city": "shanghai",
  "name": "Shanghai",
  "country": "china",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-shanghai",
   "direct": "should-i-book-shanghai-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-shanghai"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "shanghai-classical-crystal-bracelet-crafting",
    "title": "Shanghai: Classical Crystal Bracelet Crafting Workshop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e64f2294ebdfeeeac910adc2d3cffebf08e545769e83b801b6656b0ad71a8b92.jpg",
    "duration": "2 hours",
    "p": {
     "1": 3,
     "2": 5,
     "4": 9
    }
   },
   {
    "slug": "shanghai-immersive-republican-era-dinner",
    "title": "Shanghai: Immersive Republican Era Dinner Experience & Show",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/33cc695b6739093fd5ca08f82f257b2fa06807bb5db3da2b65b1db7025443e7b.jpg",
    "duration": "1.5 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 585
    }
   },
   {
    "slug": "shanghai-by-night-amazing-river-cruise-and-hot",
    "title": "Shanghai By Night: Amazing River Cruise and Hot Pot Dinning",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/588fdf814ccc816733c28d10af25cde190239b205bfc0e81f15253bec1493fb4.jpg",
    "duration": "3 hours",
    "p": {
     "1": 355,
     "2": 450,
     "4": 675
    }
   },
   {
    "slug": "shanghai-crouching-tiger-bamboo-forest-white-tea",
    "title": "Shanghai: Crouching Tiger Bamboo Forest & White Tea Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0ed3f33224a1e78652e78de12a4a85450419595dafce7fadae723c93eefe6bae.jpg",
    "duration": "11 hours",
    "p": {
     "1": 832,
     "2": 936,
     "4": 1635
    }
   },
   {
    "slug": "shanghai-fuyang-bayberry-picking-ancient-town-day",
    "title": "Shanghai: Fuyang Bayberry Picking & Ancient Town Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f8ba0e4bfed78f225149b90e4374baeffc62bfb069d4e8ccb3879302d430b38f.jpg",
    "duration": "10 hours",
    "p": {
     "1": 1235,
     "2": 1508,
     "4": 2704
    }
   }
  ]
 },
 {
  "city": "kuching",
  "name": "Kuching",
  "country": "malaysia",
  "count": 43,
  "slugs": {
   "best": "best-tours-in-kuching",
   "direct": "should-i-book-kuching-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kuching"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kuching-night-cruise-dance-show-drink-optional",
    "title": "Kuching: Night Cruise, Dance Show, Drink & Optional Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c1ac3631de1d4ecbe2403e1c4536d95a6ad69f5c57a1bd6df9391b688fbba8b7.jpg",
    "duration": "1 hour",
    "p": {
     "1": 27,
     "2": 53,
     "4": 105
    }
   },
   {
    "slug": "kubah-national-park-night-frog-adventure",
    "title": "Kubah National Park: Night Frog Adventure",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1114753/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 149,
     "2": 311,
     "4": 604
    }
   },
   {
    "slug": "kuching-semenggoh-orangutan-bidayuh-longhouse",
    "title": "Kuching: Semenggoh Orangutan & Bidayuh Longhouse",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/591985678b457afa16c8c68ce9db5bf9c10cfad2527c9c1a42ccc6c21eb2b544.png",
    "duration": "7 hours",
    "p": {
     "1": 341,
     "2": 423
    }
   },
   {
    "slug": "kuching-bako-national-park-2-day-wildlife-tour",
    "title": "Kuching: Bako National Park 2-Day Wildlife Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/88d9fb16d4872263e0f086fad4547ee9953d37c89a6242d3d16692b70a16737c.jpeg",
    "duration": "2 days",
    "p": {
     "1": 754,
     "2": 965,
     "4": 1636
    }
   },
   {
    "slug": "3d2n-batang-ai-headhunters-longhouse-rainforest",
    "title": "3D2N BATANG AI HEADHUNTERS' LONGHOUSE & RAINFOREST ADVENTURE",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d3d2a31d48a7294fed8e5450f63034de3a70426432e9be9021a93da135924c8e.jpg",
    "duration": "3 days",
    "p": {
     "1": 1507,
     "2": 1895,
     "4": 3357
    }
   }
  ]
 },
 {
  "city": "johor-bahru",
  "name": "Johor Bahru",
  "country": "malaysia",
  "count": 18,
  "slugs": {
   "best": "best-tours-in-johor-bahru",
   "direct": "should-i-book-johor-bahru-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-johor-bahru"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "johor-jdt-buggy-self-driving-tour-at-stadium",
    "title": "Johor: JDT Buggy self driving Tour at Stadium Sultan Ibrahim",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4d1acd1e7e4a4a630496421c47993b9129b10a660f6885ad3f7067d4f9c94f26.jpg",
    "duration": "8 hours",
    "p": {
     "1": 26,
     "2": 51,
     "4": 101
    }
   },
   {
    "slug": "singapore-sin-to-johor-bahru-malaysia",
    "title": "Singapore (SIN) to Johor Bahru Malaysia",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-637324/img0/1600.webp",
    "duration": "1.5 hours",
    "p": {
     "1": 237,
     "2": 237,
     "4": 271
    }
   },
   {
    "slug": "johor-bahru-seadoo-jetski-single-ride-c",
    "title": "Johor Bahru Seadoo Jetski Single Ride C",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e45d4b20ac028613cd257f395fd1b3b270c8147e1a38003c804d30d80205ccf8.jpg",
    "duration": "2.5 hours",
    "p": {
     "1": 397,
     "2": 793,
     "4": 1586
    }
   },
   {
    "slug": "kluang-farm-heritage-coffee-private-charter-day",
    "title": "Kluang Farm, Heritage & Coffee Private Charter Day Trip",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1469961/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 580,
     "2": 688,
     "4": 689
    }
   },
   {
    "slug": "johor-bahru-hop-on-hop-off-city-tour-with",
    "title": "Johor Bahru: Hop-On Hop-Off City Tour with Guide",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1315691/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 1033,
     "2": 1033,
     "4": 1033
    }
   }
  ]
 },
 {
  "city": "muscat",
  "name": "Muscat",
  "country": "oman",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-muscat",
   "direct": "should-i-book-muscat-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-muscat"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "muscat-small-group-evening-hangout-with-tea-and",
    "title": "Muscat: Small-Group Evening Hangout with Tea and Snacks",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/983238fa411b0f8058a289b3a755386431dd7b8f1a2c2069a9ccea8872f6e300.jpeg",
    "duration": "3.5 hours",
    "p": {
     "1": 12,
     "2": 24,
     "4": 47
    }
   },
   {
    "slug": "shared-nizwa-fort-souk-al-hamra-old-village-jebel",
    "title": "Shared Nizwa Fort & Souk, Al Hamra Old Village, Jebel Shams",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f18311a6ac0e0a245bec3fb409c22b291e702669350489e2efdb15e9b10b6d8c.jpeg",
    "duration": "1 day",
    "p": {
     "1": 143,
     "2": 286,
     "4": 572
    }
   },
   {
    "slug": "muscat-overnight-beach-camping-with-bbq-dinner",
    "title": "Muscat: Overnight Beach Camping with BBQ Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/06790d8a8db38b4918e44b4aacdd755b39cd568979b0d5379a5ef5c6386f5178.jpeg",
    "duration": "23 hours",
    "p": {
     "1": 332,
     "2": 663,
     "4": 1326
    }
   },
   {
    "slug": "muscat-private-al-hoota-cave-mountain-village-tour",
    "title": "Muscat: Private Al Hoota Cave & Mountain Village Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b113e45e96795044a9f332323f4f2bce6e95f6149bb6ec1c541580ceac943c7c.png",
    "duration": "8 hours",
    "p": {
     "1": 598,
     "2": 709,
     "4": 1063
    }
   },
   {
    "slug": "overnight-desert-adventure-oman",
    "title": "Overnight Desert Adventure Oman",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b454902bab9b26030ae2c570b2c1e6c4c6ad3fc2c42f6fc3586e01dd7d25ff07.jpeg",
    "duration": "2 days",
    "p": {
     "1": 1534,
     "2": 1534,
     "4": 2301
    }
   }
  ]
 },
 {
  "city": "vang-vieng",
  "name": "Vang Vieng",
  "country": "laos",
  "count": 52,
  "slugs": {
   "best": "best-tours-in-vang-vieng",
   "direct": "should-i-book-vang-vieng-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-vang-vieng"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "vang-viengkayakingwater-cavetham-chang-caveblue",
    "title": "Vang Vieng:Kayaking&Water Cave&Tham Chang Cave&Blue Lagoon 2",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/70a55f0ddd883648e6c033ecd38da6c957ce27720ff5587cb090b9906c040486.png",
    "duration": "3 hours",
    "p": {
     "1": 30,
     "2": 60,
     "4": 90
    }
   },
   {
    "slug": "nam-song-river-tubing-experience-with-hotel-pickup",
    "title": "Nam Song River Tubing Experience with Hotel Pickup",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e3f647306522a5cc7b7c8483520ce0e1051e7024a149d6f5054b0b6dd0ff87b1.jpg",
    "duration": "4 hours",
    "p": {
     "1": 82,
     "2": 84,
     "4": 125
    }
   },
   {
    "slug": "vang-vieng-jungle-caves-full-day-private-trekking",
    "title": "Vang Vieng: Jungle & Caves Full-Day Private Trekking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5de09a24baa76.jpeg",
    "duration": "7 hours",
    "p": {
     "1": 156,
     "2": 312,
     "4": 624
    }
   },
   {
    "slug": "vang-vieng-hot-air-balloon-ride-at-sunrise-or",
    "title": "Vang Vieng: Hot Air Balloon Ride at Sunrise or Sunset",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1cbad1ab587ecceec9f6880c55bfe2b82f9e1c143022e5a1f8063b177711a23a.jpeg",
    "duration": "30 minutes",
    "p": {
     "1": 228,
     "2": 455,
     "4": 910
    }
   },
   {
    "slug": "vang-viengparamotor-and-go-karting-experience",
    "title": "Vang Vieng:Paramotor and Go Karting Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a4ffa58535cd700d7b350728ce273efaf0f6bc41abe17ca3c89352e958db314c.png",
    "duration": "1 day",
    "p": {
     "1": 298,
     "2": 502,
     "4": 1004
    }
   }
  ]
 },
 {
  "city": "tel-aviv",
  "name": "Tel Aviv",
  "country": "israel",
  "count": 42,
  "slugs": {
   "best": "best-tours-in-tel-aviv",
   "direct": "should-i-book-tel-aviv-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-tel-aviv"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "tel-aviv-surf-board-or-boogie-board-rental-at",
    "title": "Tel Aviv: Surf Board or Boogie Board Rental at Beach Club",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9cdb501e1fdb959f2f9726e7a18aea55ba94b8f506d94eb8355119ebcc6cc45c.jpeg",
    "duration": "1 hour",
    "p": {
     "1": 26,
     "2": 52,
     "4": 104
    }
   },
   {
    "slug": "tel-aviv-carmel-market-neighborhood-guided",
    "title": "Tel Aviv: Carmel Market & Neighborhood Guided Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f8c053911961b03c64ffaf51dc1d15d3364d384d66b9c3214cd2fefd5abc13e5.jpg",
    "duration": "1.5 hours",
    "p": {
     "1": 117,
     "2": 130,
     "4": 260
    }
   },
   {
    "slug": "food-tour-of-sarona-market-and-azraeli-center",
    "title": "Food Tour of Sarona Market and Azraeli Center",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f51d34c60adc798eb1941f3df069b2f4caa17c21d2e95b48246b8427dab883a7.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 215,
     "2": 429,
     "4": 858
    }
   },
   {
    "slug": "tel-aviv-jaffa-tel-aviv-and-bat-yam-sightseeing",
    "title": "Tel Aviv: Jaffa, Tel Aviv, and Bat Yam Sightseeing Cruise",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6f14f7af508d8ee57dfcdfea51f7f11d62ad2197ed7d3aa555b1408e789efb44.jpeg",
    "duration": "1 hour",
    "p": {
     "1": 519,
     "2": 778,
     "4": 1555
    }
   },
   {
    "slug": "caesarea-haifa-and-acre-private-day-tour",
    "title": "Caesarea, Haifa, and Acre - Private Day Tour.",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5c9bc4fa15410584f98ebbed966bb97e8ca5386127f9816cfaefc09aab9d4069.jpg",
    "duration": "8 hours",
    "p": {
     "1": 1050,
     "2": 1050,
     "4": 1574
    }
   }
  ]
 },
 {
  "city": "thimphu",
  "name": "Thimphu",
  "country": "bhutan",
  "count": 73,
  "slugs": {
   "best": "best-tours-in-thimphu",
   "direct": "should-i-book-thimphu-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-thimphu"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "bhutan-all-inclusive-best-of-bhutan-tour-3-to",
    "title": "Bhutan: All-Inclusive Best of Bhutan Tour - 3 to 7 Days",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fca310f9138c1505a5be4b5cb436da0130fc91f5519ca8aa6a245df427e7e4a4.jpg",
    "duration": "3 days",
    "p": {
     "1": 33,
     "2": 65,
     "4": 130
    }
   },
   {
    "slug": "5-day-bhutan-bird-nature-photography-escape-with",
    "title": "5 Day Bhutan Bird & Nature Photography Escape with Stay/Meal",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9ec16ccca6ca7d005a716a268de0087d7e1cdc1217f351920c1ac43e7d6396ce.jpg",
    "duration": "5 days",
    "p": {
     "1": 1026,
     "2": 1368,
     "4": 2462
    }
   },
   {
    "slug": "bhutan-5-day-wellness-buddhism-retreat-tigers",
    "title": "Bhutan: 5 Day Wellness Buddhism Retreat tiger's nest Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/70f958acdc547a64722942a9863dbbb5c0345b879cf9795655ce698d32c3daee.jpg",
    "duration": "5 days",
    "p": {
     "1": 1747,
     "2": 3494,
     "4": 6988
    }
   },
   {
    "slug": "8-day-cultural-immersion",
    "title": "8 Day Cultural Immersion",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/647c478ab3fc4.jpeg",
    "duration": "8 days",
    "p": {
     "1": 2470,
     "2": 3380,
     "4": 5720
    }
   },
   {
    "slug": "bhutan-biodiversity-birding-expedition-10-days9",
    "title": "Bhutan Biodiversity & Birding Expedition - 10 Days/9 Nights",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d9e6f5418774d7cbc904e51db19f0ee051601c01db874d338f52cf52b1030977.jpg",
    "duration": "10 days",
    "p": {
     "1": 2722,
     "2": 4431,
     "4": 6646
    }
   }
  ]
 },
 {
  "city": "paro",
  "name": "Paro",
  "country": "bhutan",
  "count": 19,
  "slugs": {
   "best": "best-tours-in-paro",
   "direct": "should-i-book-paro-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-paro"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "paro-guided-walking-tour-with-market-visit-snack",
    "title": "Paro: Guided Walking Tour with Market Visit & Snack",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1219b39f2f641edc197a47604745f6e7cbffa72b367c1cde0b77bea50e525fbc.jpg",
    "duration": "1 day",
    "p": {
     "1": 124,
     "2": 137,
     "4": 274
    }
   },
   {
    "slug": "from-parothimpu-national-museum-dzong-and-temple",
    "title": "From Paro/Thimpu :- National Museum, Dzong, and Temple Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/446d41bf1d851e190b0abfcc11c19125ee5fa41997acbf856f81557e9e3f92c2.jpg",
    "duration": "6 hours",
    "p": {
     "1": 196,
     "2": 240,
     "4": 480
    }
   },
   {
    "slug": "bhutan-conquering-tigers-nest-monastery-an-epic",
    "title": "Bhutan: Conquering Tiger's Nest Monastery, an Epic Hike",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9d8bc28ad92af5263752f4a9242f54e7d040e42c28385c765ad296b4eb074f82.jpeg",
    "duration": "1 day",
    "p": {
     "1": 390,
     "2": 780,
     "4": 1560
    }
   },
   {
    "slug": "paro-3-day-private-tour-with-tshechu-festival",
    "title": "Paro: 3-Day Private Tour with Tshechu Festival & Tiger's Nest",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e1ba9af97700a66441c71639edb05c91d14e1b13465aa18dbd18934afbed959f.jpg",
    "duration": "3 days",
    "p": {
     "1": 1573,
     "2": 1778,
     "4": 3283
    }
   },
   {
    "slug": "bhutan-birdwatching-discovery-forests-valleys",
    "title": "Bhutan Birdwatching Discovery: Forests, Valleys & Wetlands",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/412b2cc993d893b63524e2da1f81b4e6ce2296cfb51145d1d91a53d1c1c06aa7.jpg",
    "duration": "6 days",
    "p": {
     "1": 2462,
     "2": 2982,
     "4": 4650
    }
   }
  ]
 },
 {
  "city": "jeddah",
  "name": "Jeddah",
  "country": "saudi-arabia",
  "count": 76,
  "slugs": {
   "best": "best-tours-in-jeddah",
   "direct": "should-i-book-jeddah-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-jeddah"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "jeddah-red-sea-stand-up-paddleboarding-experience",
    "title": "Jeddah: Red Sea Stand-Up Paddleboarding Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0b19fc5035b6ace23cf58822c12a1fe58cdbb00907c6be9924ced09f1db6555a.jpeg",
    "duration": "1 hour",
    "p": {
     "1": 33,
     "2": 65,
     "4": 130
    }
   },
   {
    "slug": "jeddah-marina-tour-art-workshop-teamlab-exhibition",
    "title": "Jeddah Marina Tour, Art Workshop & teamLab Exhibition",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/23aecc511d9b380eb39b835fe26938b0189b638b4d4107b7dc3a37de85ad82c5.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 233,
     "2": 466,
     "4": 931
    }
   },
   {
    "slug": "private-guided-jeddah-walking-tour",
    "title": "Private Guided Jeddah Walking Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4d9597c08d8311c41ffbc42f6f0591dbd25cfc44da0f328884292d27154cf510.jpg",
    "duration": "6 hours",
    "p": {
     "1": 358,
     "2": 358,
     "4": 537
    }
   },
   {
    "slug": "jeddah-private-desert-safari-buggy-ride-beach",
    "title": "Jeddah: Private Desert Safari, Buggy Ride & Beach Horse Ride",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cb87fc33acd025626d790bdec2fefbc84e6e9b87c5be45bb9120b3989bbeeb12.jpg",
    "duration": "2 hours",
    "p": {
     "1": 1039,
     "2": 1039,
     "4": 1559
    }
   }
  ]
 },
 {
  "city": "aqaba",
  "name": "Aqaba",
  "country": "jordan",
  "count": 161,
  "slugs": {
   "best": "best-tours-in-aqaba",
   "direct": "should-i-book-aqaba-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-aqaba"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "wadirumhalf-day-camel-tour-with-jeep-4x4",
    "title": "Wadirum:Half-Day Camel Tour with Jeep 4x4",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/03005e8f67949af1b6cacb652691880aa0aa03440202581020190e477473cd6e.jpg",
    "duration": "1 hour",
    "p": {
     "1": 20,
     "2": 39,
     "4": 78
    }
   },
   {
    "slug": "shore-dive-in-red-sea-with-pick-up-snacks",
    "title": "shore dive in red sea with pick up & snacks",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ed6d39b13759ede5.jpeg",
    "duration": "1 day",
    "p": {
     "1": 67,
     "2": 134,
     "4": 267
    }
   },
   {
    "slug": "wadi-rum-half-day-jeep-tour-with-sandboarding",
    "title": "Wadi Rum: Half-Day Jeep Tour with Sandboarding & Bedouin tea",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb4a6c1b9fbe9de5f29208dadc1e0dff6e3ead040b9fb2244c0dfca888323fa0.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 115,
     "2": 153,
     "4": 229
    }
   },
   {
    "slug": "desert-secret-two-days-and-nights-in-the-bedouin",
    "title": "Desert Secret: Two Days and Nights in the Bedouin World",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e42cd910433e437cc8b7677edf3d343c9104bd8ce9b58dc53434905b1a406704.jpeg",
    "duration": "2 days",
    "p": {
     "1": 239,
     "2": 420,
     "4": 763
    }
   },
   {
    "slug": "wadi-rum-overnight-jeep-tour-with-meals-and",
    "title": "Wadi Rum: Overnight Jeep Tour with Meals and Sandboarding",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dea87891962f184bdcab0100c7b15d8e6af5a897662bc4fea89cbec2994a719.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 410,
     "2": 412,
     "4": 725
    }
   }
  ]
 },
 {
  "city": "alula",
  "name": "AlUla",
  "country": "saudi-arabia",
  "count": 48,
  "slugs": {
   "best": "best-tours-in-alula",
   "direct": "should-i-book-alula-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-alula"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "alula-dadan-jabal-ikmah-tour-of-ancient-rock",
    "title": "AlUla: Dadan & Jabal Ikmah Tour of Ancient Rock Inscriptions",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e3d32074bdc6e38fb5d1c1038e59f5fa9cfdbbed4d87e96005ffb238ec9fb8f7.jpg",
    "duration": "2 hours",
    "p": {
     "1": 25,
     "2": 50,
     "4": 99
    }
   },
   {
    "slug": "alula-private-old-town-oasis-harrat-sunset",
    "title": "AlUla Private Old Town, Oasis & Harrat Sunset",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5b977d84c9ff11d53d2a1a517275aa3f50d4e6c01e0d198b5052c0a6a52c38dc.png",
    "duration": "3.5 hours",
    "p": {
     "1": 298,
     "2": 298,
     "4": 593
    }
   },
   {
    "slug": "al-ula-group-shuttle-bus-tour-of-unesco-listed",
    "title": "Al-Ula: Group Shuttle Bus Tour of UNESCO-Listed Hegra",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/313a2aa40bfe6a85f0964f682c2c84888ca5594e273455f6adcbb7496a936b37.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 496,
     "2": 496,
     "4": 743
    }
   },
   {
    "slug": "alula-a-day-trip-to-al-ula-old-town",
    "title": "AlUla: A day trip to Al-Ula Old Town and back to Al-Madinah",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe7f3b49947f328567c1def4a87fee5fffad1594cedf25071075f10a98d122bc.jpg",
    "duration": "11 hours",
    "p": {
     "1": 888,
     "2": 888,
     "4": 1332
    }
   },
   {
    "slug": "al-ula-wonders-tour-with-round-trip-transport",
    "title": "Al-Ula Wonders Tour with Round-Trip Transport from Madinah",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/23a2eb6ff1aa55907582a6625f51d652b86bb57126bc5c11b59d3fd2c287567c.jpg",
    "duration": "5 hours",
    "p": {
     "1": 991,
     "2": 991,
     "4": 1486
    }
   }
  ]
 },
 {
  "city": "vientiane",
  "name": "Vientiane",
  "country": "laos",
  "count": 65,
  "slugs": {
   "best": "best-tours-in-vientiane",
   "direct": "should-i-book-vientiane-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-vientiane"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "temple-bamboo-spiritual-tour",
    "title": "Vientiane: Self Bamboo Drip Coffee with Temple View",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/382e753c15df86e342b288c869fd840456588e61f8bb8bb581635158bc23b559.jpg",
    "duration": "2 hours",
    "p": {
     "1": 12,
     "2": 24,
     "4": 47
    }
   },
   {
    "slug": "vientiane-lao-market-food-discovery-tour-for-2",
    "title": "Vientiane: Lao Market Food Discovery Tour for 2 hours",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8e451a40f0a453f9118413b2a701732754adf4bccc23941f4ba5c9924e322bc.jpg",
    "duration": "2 hours",
    "p": {
     "1": 90,
     "2": 90,
     "4": 135
    }
   },
   {
    "slug": "lao-art-museum-entry-ticket-with-transfers-ev",
    "title": "Lao Art Museum Entry Ticket with Transfers & EV Ride for 2",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fc76c2f49fe4e6b4e5a30ee1864b356a4da2cee960039a418db78a6ac76488c4.png",
    "duration": "3 hours",
    "p": {
     "1": 150,
     "2": 150,
     "4": 299
    }
   },
   {
    "slug": "vientiane-vieng-private-tour",
    "title": "Vientiane, Vang Vieng & Luang Prabang: Private 4-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3fa13f6a047d67c85dc04b3b9b4d8e3f8f8fa557604c8ca0ca8a946f09862301.jpg",
    "duration": "4 days",
    "p": {
     "1": 1299,
     "2": 2078,
     "4": 3635
    }
   }
  ]
 },
 {
  "city": "petra",
  "name": "Petra",
  "country": "jordan",
  "count": 166,
  "slugs": {
   "best": "best-tours-in-petra",
   "direct": "should-i-book-petra-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-petra"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "petra-virtual-reality-nabateans-daily-life-3d-8k",
    "title": "Petra: Virtual Reality Nabateans Daily Life 3D 8K",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/72f247e1d66e127244e8002b36d518e33bcdae720ef265d92e233f6cb99901ee.jpeg",
    "duration": "20 minutes",
    "p": {
     "1": 20,
     "2": 39
    }
   },
   {
    "slug": "petra-full-day-private-tour-from-amman-with-hotel",
    "title": "Petra : Full-Day Private Tour from Amman with Hotel Pickup",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6357076aa0c0e896f1d779ef0028d287833514efad9a29b61524556874dd7ea1.jpg",
    "duration": "12 hours",
    "p": {
     "1": 306,
     "2": 306,
     "4": 477
    }
   },
   {
    "slug": "from-aqaba-2-day-private-petra-wadi-rum-tour",
    "title": "From Aqaba: 2-Day Private Petra & Wadi Rum Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e4468c269fc4fa989f334c4146c503f706cef69c37feacc849e0b55b4611aac2.png",
    "duration": "2 days",
    "p": {
     "1": 544,
     "2": 1087,
     "4": 1631
    }
   },
   {
    "slug": "4-days-tour-jerash-amman-petra-wadi-rum-dead",
    "title": "4-Days tour : Jerash, Amman, Petra ,Wadi-rum& Dead-sea.",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/71e75f6d58351a61.jpeg",
    "duration": "4 days",
    "p": {
     "1": 983,
     "2": 984,
     "4": 1476
    }
   },
   {
    "slug": "petra-highlights-guided-tour",
    "title": "JORDAN'S HIGHLIGHTS",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/783ae9607e1127c9a09f0c098432d95cf6bef0527cac500a77051f5c4af141b6.jpeg",
    "duration": "5 days",
    "p": {
     "1": 1690,
     "2": 3380,
     "4": 6760
    }
   }
  ]
 },
 {
  "city": "amman",
  "name": "Amman",
  "country": "jordan",
  "count": 106,
  "slugs": {
   "best": "best-tours-in-amman",
   "direct": "should-i-book-amman-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-amman"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "amman-queen-alia-airport-bus-transfer-fromto",
    "title": "Amman Queen Alia Airport: Bus Transfer from/to Amman North",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/64b7e108730b1.jpeg",
    "duration": "45 minutes",
    "p": {
     "1": 9,
     "2": 17,
     "4": 33
    }
   },
   {
    "slug": "amman-seven-sleepers-abu-jaber-caves-tour",
    "title": "Amman: Seven Sleepers & Abu Jaber Caves Tour Experience",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/10a087007e1df238d1e0e32d8cf481ff389c27e630f820c9e4555608c7695919.png",
    "duration": "3 hours",
    "p": {
     "1": 129,
     "2": 149,
     "4": 229
    }
   },
   {
    "slug": "from-amman-umayyad-desert-castles-tour-with",
    "title": "From Amman: Umayyad Desert Castles Tour with Transfer",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4fa24de81e877.png",
    "duration": "6 hours",
    "p": {
     "1": 205,
     "2": 214,
     "4": 320
    }
   },
   {
    "slug": "from-amman-full-day-tour-of-amman-and-desert",
    "title": "From Amman: Full-Day Tour of Amman and Desert Castles",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/33c8054fef092806.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 267,
     "2": 298,
     "4": 447
    }
   },
   {
    "slug": "amman-womens-trip-perfume-workshop-and-cultural",
    "title": "Amman: Women's Trip - Perfume Workshop and Cultural Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/16112300f15805ca2dfdb60bb52440fc067c051b60a0d05f0b0b5798aaf644a0.jpg",
    "duration": "1 day",
    "p": {
     "1": 380,
     "2": 759,
     "4": 1518
    }
   }
  ]
 },
 {
  "city": "tbilisi",
  "name": "Tbilisi",
  "country": "georgia",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-tbilisi",
   "direct": "should-i-book-tbilisi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-tbilisi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "tbilisi-kakheti-wine-region-day-trip-with-wine",
    "title": "Tbilisi: Kakheti Wine Region Day Trip with Wine Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/882e4235e223d1a803318007e62529c820fa381c88acbc7fb7d82d2107b20c58.jpg",
    "duration": "10 hours",
    "p": {
     "1": 11,
     "2": 21,
     "4": 41
    }
   },
   {
    "slug": "tbilisi-vardzia-khertvisi-rabati-borjomi-day-trip",
    "title": "Tbilisi: Vardzia, Khertvisi, Rabati, & Borjomi Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1888715cf9983a3f8bc958a958538511bfa5a6cf76ec0f516fec50b327f17e54.jpg",
    "duration": "14 hours",
    "p": {
     "1": 42,
     "2": 84,
     "4": 167
    }
   },
   {
    "slug": "tbilisi-mtatsminda-myths-legends-tour",
    "title": "Tbilisi: Mtatsminda Myths & Legends Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2e1cb2f0bfd912cc90612b60716965cf5b41949ca0d2822b05bb7ed97b41be28.jpeg",
    "duration": "2 hours",
    "p": {
     "1": 85,
     "2": 169,
     "4": 338
    }
   },
   {
    "slug": "from-tbilisi-private-tsalka-canyon-tour-dashbashi",
    "title": "From Tbilisi: Private Tsalka Canyon Tour (Dashbashi)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e1bdb0d8d274df4e.png",
    "duration": "7 hours",
    "p": {
     "1": 234,
     "2": 234,
     "4": 351
    }
   },
   {
    "slug": "from-tbilisi-pasanauri-river-rafting-adventure",
    "title": "From Tbilisi: Pasanauri River Rafting Adventure, Food, Wine",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9782268c531b5bfb4bad3d9b2d8ef991d05fd4374173725e3d7fe3d471806d39.jpg",
    "duration": "6 hours",
    "p": {
     "1": 437,
     "2": 437,
     "4": 656
    }
   }
  ]
 },
 {
  "city": "yerevan",
  "name": "Yerevan",
  "country": "armenia",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-yerevan",
   "direct": "should-i-book-yerevan-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-yerevan"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "step-into-stories-yerevan-unlock-armenia",
    "title": "Step Into Stories: Yerevan + \"Unlock Armenia\" Masterclass",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5451b26ae46e786df1d232b1803aa8228c8f91e0609ba5b514e5a4a64bc45b67.jpg",
    "duration": "5 hours",
    "p": {
     "1": 7,
     "2": 13,
     "4": 26
    }
   },
   {
    "slug": "yerevan-tbilisi-group-tour",
    "title": "Tbilisi to Armenia Day Tour: Sevan & Yerevan Small Group",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a91c0d8e2367bdfd20a276548d3e682e32012d5dea7a7b28e8dd13b47f0f4407.jpg",
    "duration": "17 hours",
    "p": {
     "1": 90,
     "2": 180,
     "4": 359
    }
   },
   {
    "slug": "from-yerevan-lake-sevan-and-dilijan-private-day",
    "title": "From Yerevan: Lake Sevan and Dilijan Private Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a1a2ab8c81a6855a93a6b24725ea0fb412bcbc98d29d9c2f44b082868ece5e27.jpg",
    "duration": "10 hours",
    "p": {
     "1": 194,
     "2": 194,
     "4": 291
    }
   },
   {
    "slug": "from-yerevan-etchmiadzin-zvartnots-metsamor-tour",
    "title": "From Yerevan: Etchmiadzin, Zvartnots & Metsamor Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1d3b8478b16c5bf77d9a67d6bbf5714bdc282430893a81a1344583188d1c0d05.png",
    "duration": "8 hours",
    "p": {
     "1": 332,
     "2": 332,
     "4": 498
    }
   },
   {
    "slug": "from-yerevan-one-day-tour-to-georgia",
    "title": "From Yerevan: One Day Tour to Georgia",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ecbc01e67cb4dbdcb346cd82c32d25db413e4561b4f15ad6af2697952697cc94.jpg",
    "duration": "10 hours",
    "p": {
     "1": 519,
     "2": 519,
     "4": 779
    }
   }
  ]
 },
 {
  "city": "baku",
  "name": "Baku",
  "country": "azerbaijan",
  "count": 386,
  "slugs": {
   "best": "best-tours-in-baku",
   "direct": "should-i-book-baku-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-baku"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "baku-absheron-entry-ticket",
    "title": "Baku: Gobustan/Absheron guided tour with lunch and tickets",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6bfc8288443b7e954ab8455a5a0b80d2e2a1a9a883661f3aa1f9c46c339d670f.png",
    "duration": "7.5 hours",
    "p": {
     "1": 3,
     "2": 6,
     "4": 12
    }
   },
   {
    "slug": "historical-cultural-gobustan-and-abseron-tour",
    "title": "Historical, Cultural Gobustan and Abseron Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/67d8655a269e5fca7cd707bc963ee632cc8a1f1f221843342b965e7432977112.jpg",
    "duration": "7 hours",
    "p": {
     "1": 39,
     "2": 78,
     "4": 156
    }
   },
   {
    "slug": "baku-free-walking-tour-dinner-at-shirvanshah",
    "title": "Baku: Free Walking Tour & Dinner at Shirvanshah Museum",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9ed1ce608909dd2ef0dc568789d683ed09c2d344bd293f2c43c287f7ed89bff3.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 77,
     "2": 154,
     "4": 307
    }
   },
   {
    "slug": "baku-meysari-guided-tour",
    "title": "From Baku: Shamakhi City Tour, Alpaca Farm & Meysari Winery",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/af69aa3fe713d3af9b54ded64380f0b17f14e14dbc2f651ab442f5e05db79b60.jpg",
    "duration": "10 hours",
    "p": {
     "1": 208,
     "2": 221,
     "4": 332
    }
   },
   {
    "slug": "baku-gobustan-national-park-tour-with-hotel-pickup",
    "title": "Baku: Gobustan National Park Tour with Hotel Pickup",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6664b9ae68a23de5d036f0a02fdd206de968458d58d618262fd6996a2fc75cc6.jpg",
    "duration": "4 hours",
    "p": {
     "1": 376,
     "2": 403,
     "4": 605
    }
   }
  ]
 },
 {
  "city": "luang-prabang",
  "name": "Luang Prabang",
  "country": "laos",
  "count": 141,
  "slugs": {
   "best": "best-tours-in-luang-prabang",
   "direct": "should-i-book-luang-prabang-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-luang-prabang"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "luang-prabang-station-entry-ticket",
    "title": "Luang Prabang to Train Station Shared Minivan Ticket",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c47720f4e3603c1a8d14831b43bcaca1e00f47f229d64953e8ddbc8d045d8195.jpeg",
    "duration": "1.5 hours",
    "p": {
     "1": 8,
     "2": 16,
     "4": 32
    }
   },
   {
    "slug": "luang-prabang-half-day-cycling-tour-pottery",
    "title": "Luang Prabang: Half-Day Cycling Tour & Pottery Workshop",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4152aab770ded76d53d0c79f629ca108ee5a80b37190b2896b6dd0d8988698e6.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 59,
     "2": 117,
     "4": 234
    }
   },
   {
    "slug": "luang-prabang-mekong-sunset-tour",
    "title": "Luang Prabang: Mekong River Sunset Cruise and Dinner",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5ef740239a7600b8933a77bd404eff84d523806c61885bbc20126f129b86c920.png",
    "duration": "2.5 hours",
    "p": {
     "1": 103,
     "2": 206,
     "4": 411
    }
   },
   {
    "slug": "luang-prabang-heritage-city-tour-sunset-mekong",
    "title": "Luang Prabang: Heritage City Tour & Sunset Mekong Cruise",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/73c2cdf3d240ceb81d79f8419fac7dba0722cc48514632bf8f64055dc112821c.jpg",
    "duration": "6 hours",
    "p": {
     "1": 241,
     "2": 241,
     "4": 377
    }
   },
   {
    "slug": "luang-prabang-ceremony-boat-tour",
    "title": "Luang Prabang: Mekong River Cruise with Baci Ceremony",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ebd87bd7d965ec1268d61d7a7fd3b9b88989e299ce382ae382b11874a9cb960a.jpg",
    "duration": "3.5 hours",
    "p": {
     "1": 440,
     "2": 440,
     "4": 660
    }
   }
  ]
 },
 {
  "city": "almaty",
  "name": "Almaty",
  "country": "kazakhstan",
  "count": 189,
  "slugs": {
   "best": "best-tours-in-almaty",
   "direct": "should-i-book-almaty-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-almaty"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "almaty-walking-tour-city-centre-highlights-with",
    "title": "Almaty Walking Tour: City Centre Highlights (with Tasting)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/74cb8519cf1e49d4358b55eeb2df06232f06dca4a84aa467dc5cc241936f6708.jpg",
    "duration": "3.5 hours",
    "p": {
     "1": 33,
     "2": 65,
     "4": 130
    }
   },
   {
    "slug": "almaty-must-see-private-walking-tour",
    "title": "Almaty : Must-See Private Walking tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07d835f3ae1d968b02980a200d54318f52a3fa77bd285cb47b914d5a10f32450.jpg",
    "duration": "4 hours",
    "p": {
     "1": 189,
     "2": 189,
     "4": 320
    }
   },
   {
    "slug": "big-almaty-lake-alma-arasan-gorge-tour-with-drone",
    "title": "Big Almaty Lake & Alma-Arasan Gorge: Tour with Drone Shots",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3aeb4395c72ccad878459a4b9badcd356a769f3180c4c562c0cfd542c5e6f174.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 363,
     "2": 363,
     "4": 545
    }
   },
   {
    "slug": "from-almaty-private-charyn-canyon-kolsai-lakes",
    "title": "From Almaty: Private Charyn Canyon & Kolsai Lakes Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4e99b4dc62431d5ac5f95d76a11d30ee27c079f9fc127a5926b362b8ab88afa9.jpeg",
    "duration": "14 hours",
    "p": {
     "1": 683,
     "2": 689,
     "4": 1034
    }
   },
   {
    "slug": "almaty-private-suv-tour-to-kolsay-kaindy",
    "title": "Almaty: Private SUV Tour to Kolsay & Kaindy",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/120923ed66f2d6d8397c4f14d6bd74e09e3b46a5ebb9d88ad3355c65f85293cd.jpg",
    "duration": "15 hours",
    "p": {
     "1": 1451,
     "2": 1451,
     "4": 2176
    }
   }
  ]
 },
 {
  "city": "kota-kinabalu",
  "name": "Kota Kinabalu",
  "country": "malaysia",
  "count": 102,
  "slugs": {
   "best": "best-tours-in-kota-kinabalu",
   "direct": "should-i-book-kota-kinabalu-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kota-kinabalu"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kota-kinabalu-5-star-shangri-la-tanjung-aru-hotel",
    "title": "Kota Kinabalu: 5 Star Shangri-La Tanjung Aru Hotel SUP Yoga",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/093547ac4980f492102a7d3e76ac75d54b113c78d64b158f9c0f665d43e1e663.jpg",
    "duration": "1 hour",
    "p": {
     "1": 33,
     "2": 65,
     "4": 129
    }
   },
   {
    "slug": "kota-kinabalu-cow-island-snorkeling-with-lunch",
    "title": "Kota Kinabalu Cow Island snorkeling with Lunch buffet",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1218112/img0/1600.webp",
    "duration": "9 hours",
    "p": {
     "1": 114,
     "2": 225,
     "4": 449
    }
   },
   {
    "slug": "kota-kinabalu-exclusive-private-tour-to-discover",
    "title": "Kota Kinabalu: Exclusive Private Tour to Discover the City",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-524556/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 164,
     "2": 328,
     "4": 656
    }
   },
   {
    "slug": "tanjung-aru-beach-to-island-sea-kayaking-and",
    "title": "Tanjung Aru beach to Island Sea Kayaking and Snorkeling Trip",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1354134/img0/1600.webp",
    "duration": "7 hours",
    "p": {
     "1": 238,
     "2": 475
    }
   },
   {
    "slug": "kota-kinabalu-moonbay-island-diving-with-lunch",
    "title": "Kota Kinabalu: MoonBay Island Diving with Lunch & Transfer",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1498672/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 367,
     "2": 734,
     "4": 1467
    }
   }
  ]
 },
 {
  "city": "kathmandu",
  "name": "Kathmandu",
  "country": "nepal",
  "count": 500,
  "slugs": {
   "best": "best-tours-in-kathmandu",
   "direct": "should-i-book-kathmandu-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-kathmandu"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kathmandu-walking-tour-with-monkey-temple-durbar",
    "title": "Kathmandu: Walking Tour with Monkey Temple & Durbar Square",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/17379c867a25536f93c25e6c14867f0f0c0ef4bc0b8be712f6bccf364848e60c.png",
    "duration": "4 hours",
    "p": {
     "1": 13,
     "2": 13,
     "4": 26
    }
   },
   {
    "slug": "from-kathmandu-car-tour-of-chandragiri-hill",
    "title": "From Kathmandu: Car Tour of Chandragiri Hill & Monkey Temple",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7137df215c492797190b3896328ddae2f2314cfbcb74b84f169dfdf6ccb2deb4.jpg",
    "duration": "6 hours",
    "p": {
     "1": 115,
     "2": 133,
     "4": 265
    }
   },
   {
    "slug": "chitwan-1-night-jungle-safari-with-transfers-from",
    "title": "Chitwan: 1-Night Jungle Safari with Transfers from Kathmandu",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1cae98c25b3b03cac81651969f0239011ecda14b3fc736a43a530378edeea13a.jpg",
    "duration": "2 days",
    "p": {
     "1": 202,
     "2": 351,
     "4": 650
    }
   },
   {
    "slug": "kathmandu-8-day-langtang-valley-trek-wkyanjin-ri",
    "title": "Kathmandu: 8-Day Langtang Valley Trek w/Kyanjin Ri Viewpoint",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/80ad63749b3c0c4d14f07117f8c1f07c862d340fbbddd916d19ee134601da7ba.jpg",
    "duration": "8 days",
    "p": {
     "1": 711,
     "2": 1422,
     "4": 2844
    }
   },
   {
    "slug": "mera-peak-expedition-best-climbing-package-in",
    "title": "Mera Peak Expedition - Best Climbing Package in Nepal",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/53f3c8f36394457cdf6bc38b29472120cf6c9e2ee3fd01f953a5a35ae5257861.jpg",
    "duration": "35 minutes",
    "p": {
     "1": 1884,
     "2": 3638,
     "4": 6755
    }
   }
  ]
 },
 {
  "city": "singapore",
  "name": "Singapore",
  "country": "singapore",
  "count": 318,
  "slugs": {
   "best": "best-tours-in-singapore",
   "direct": "should-i-book-singapore-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-singapore"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "singapore-city-walking-tour-heartbeat-of-the-city",
    "title": "Singapore City Walking Tour: Heartbeat of the City",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/62ddf61caa045e77009c6573a26ff1f6885c47686b4c64e2e8c98fbe727246c8.jpg",
    "duration": "2.5 hours",
    "p": {
     "1": 6,
     "2": 11,
     "4": 21
    }
   },
   {
    "slug": "singapore-supreme-court-tour-past-and-present",
    "title": "Singapore: Supreme Court Tour - Past and Present",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e6cb081f61761a18b1a33aff21fd6079f0626d765943a0aa800581b5724fa9c2.jpg",
    "duration": "3 hours",
    "p": {
     "1": 90,
     "2": 179,
     "4": 358
    }
   },
   {
    "slug": "singapore-peranakan-culture-cuisine-hidden",
    "title": "Singapore: Peranakan Culture, Cuisine & Hidden Treasures",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0dd64a463d7a8e18127f0275dc8ca56d6e5bd274e6cf4264e942d643249d9a23.jpg",
    "duration": "2.5 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 586
    }
   },
   {
    "slug": "private-tour-sightseeing-marina-bay-sandsriver",
    "title": "Private Tour sightseeing Marina Bay Sands+River Cruise(Max6)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sg-729588/img0/1600.webp",
    "duration": "3.5 hours",
    "p": {
     "1": 252,
     "2": 553,
     "4": 1031
    }
   },
   {
    "slug": "singapore-chinatown-and-little-india-private",
    "title": "Singapore: Chinatown and Little India Private Walking Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/sg-613539/img0/1600.webp",
    "duration": "3 hours",
    "p": {
     "1": 401,
     "2": 401,
     "4": 533
    }
   }
  ]
 },
 {
  "city": "riyadh",
  "name": "Riyadh",
  "country": "saudi-arabia",
  "count": 101,
  "slugs": {
   "best": "best-tours-in-riyadh",
   "direct": "should-i-book-riyadh-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-riyadh"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "riyadh-cycling-tour-at-king-khalid-reserve",
    "title": "Riyadh: Cycling Tour at King Khalid Reserve",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fd4f4f2aa16e967603cc61481afe8be964b40afafdfed9840c1369beebf961b5.jpg",
    "duration": "1 hour",
    "p": {
     "1": 30,
     "2": 60,
     "4": 120
    }
   },
   {
    "slug": "riyadh-trip-to-edge-of-the-world",
    "title": "Riyadh: Trip to Edge of the World",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/117a801d50c72838cb99fe1e35c1076ba291dbefe3556f58ced00021a2178594.png",
    "duration": "3.5 hours",
    "p": {
     "1": 156,
     "2": 312,
     "4": 624
    }
   },
   {
    "slug": "paragliding-and-buggy-riyadh-sand-dunes-adventure",
    "title": "Paragliding and Buggy Riyadh: Sand Dunes Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/538ef5a03a786cf3bb7344af14772beadc8f7908293dcb7a967a0e5b712715f1.png",
    "duration": "5 hours",
    "p": {
     "1": 286,
     "2": 572,
     "4": 1144
    }
   },
   {
    "slug": "riyadh-explore-the-heart-of-saudi-arabia",
    "title": "Riyadh: Explore the Heart of Saudi Arabia",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ea3ab4616db74cb840f95279a9765214887555cd4902f71638e6780985447257.jpg",
    "duration": "7 hours",
    "p": {
     "1": 583,
     "2": 1165
    }
   },
   {
    "slug": "riyadh-2-day-private-tour-with-guide-and-vip",
    "title": "Riyadh: 2-Day Private Tour with Guide and VIP Transportation",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/732581b45244a2ee8aedd29889e7404cd1c660085fc2e1d1bab8067c4efa9d57.jpg",
    "duration": "2 days",
    "p": {
     "1": 1118,
     "2": 1118,
     "4": 1677
    }
   }
  ]
 },
 {
  "city": "ulaanbaatar",
  "name": "Ulaanbaatar",
  "country": "mongolia",
  "count": 137,
  "slugs": {
   "best": "best-tours-in-ulaanbaatar",
   "direct": "should-i-book-ulaanbaatar-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-ulaanbaatar"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "ulaanbaatar-shopping-tour-shop-like-a-local",
    "title": "Ulaanbaatar Shopping Tour: Shop Like a Local",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/034dbddfe58be3ba9a6fef7cacf2eec2674749c5386770a931280c688d247699.jpg",
    "duration": "6 hours",
    "p": {
     "1": 38,
     "2": 76,
     "4": 151
    }
   },
   {
    "slug": "private-terelj-national-park-chinggis-khan-statue",
    "title": "Private Terelj National Park & Chinggis Khan Statue Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9642e0e5e8f88d21dabfe5a53efb047bc87fe30e9d69c6c6a527f02c9f1a3aca.jpg",
    "duration": "8 hours",
    "p": {
     "1": 195,
     "2": 338,
     "4": 572
    }
   },
   {
    "slug": "travel-to-gobi-by-train-visit-world-energy-center",
    "title": "Travel to Gobi by train Visit World energy Center",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8b38a0bd95f6e6802791c1816bfb83826bf6326582814dfc7105717334738646.jpg",
    "duration": "2 days",
    "p": {
     "1": 611,
     "2": 806,
     "4": 1378
    }
   },
   {
    "slug": "darkhan-heritage-shamanic-culture-tour-from",
    "title": "Darkhan Heritage & Shamanic Culture Tour from Ulaanbaatar",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d745b77a5d3de4c675e63dc2a1aa0c5b73bb050295d5a0b81234332b1ef254ae.jpg",
    "duration": "2 days",
    "p": {
     "1": 1441,
     "2": 1729,
     "4": 3776
    }
   },
   {
    "slug": "5-day-winter-khuvsgul-lake-and-terelj-national",
    "title": "5 day Winter Khuvsgul lake and Terelj National park",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/45059ea8280a0713b599fc61764235eb2d84e26cf4334cfa91c6a35b347b3e40.jpeg",
    "duration": "5 days",
    "p": {
     "1": 2730,
     "2": 3068,
     "4": 4602
    }
   }
  ]
 },
 {
  "city": "madaba",
  "name": "Madaba",
  "country": "jordan",
  "count": 33,
  "slugs": {
   "best": "best-tours-in-madaba",
   "direct": "should-i-book-madaba-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-madaba"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "amman-privategroup-dead-sea-baptism-site-nebo-st",
    "title": "Amman :Private/group Dead Sea, Baptism site, Nebo, St John",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2aaf81f69ebc9bc7997738850ebba73106adb74b3856a561e6bf9f092d871dab.jpg",
    "duration": "10 hours",
    "p": {
     "1": 77,
     "2": 153,
     "4": 298
    }
   },
   {
    "slug": "amman-umm-ar-rasas-madaba-mount-nebo-dead-sea",
    "title": "Amman: Umm ar-Rasas, Madaba, Mount Nebo, & Dead Sea Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3ac7f2874bb8abfaea2890446bdad2ceccea5b9631b101030a6cec0ae25335ea.jpg",
    "duration": "8 hours",
    "p": {
     "1": 174,
     "2": 191
    }
   },
   {
    "slug": "jordan-mosaic-wonders-umm-ar-rasas-madaba-mount",
    "title": "Jordan Mosaic Wonders: Umm ar-Rasas, Madaba & Mount Nebo",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ef0a20a6190ebc7105013264ab8493eaf5d23272da4215c5dbcd5761aef2b7e.jpg",
    "duration": "1 day",
    "p": {
     "1": 212,
     "2": 221
    }
   },
   {
    "slug": "amman-dead-sea-baptism-site-mount-nebo-and-st",
    "title": "Amman: Dead Sea, Baptism Site, Mount Nebo and St George Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fed4093d34ffaf0d035920483aa6c023913f2f73dc93ea421cae37fe293ae9b8.jpg",
    "duration": "10 hours",
    "p": {
     "1": 246,
     "2": 248,
     "4": 372
    }
   },
   {
    "slug": "amman-main-hot-springs-and-dead-sea-day-trip",
    "title": "Amman: Ma'in Hot Springs and Dead Sea Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3fe171aab8037fa33fdd45687bd1aa425e214b4189465db66a722cba28773fb8.jpg",
    "duration": "7 hours",
    "p": {
     "1": 267,
     "2": 306,
     "4": 458
    }
   }
  ]
 },
 {
  "city": "mirbat",
  "name": "Mirbat",
  "country": "oman",
  "count": 20,
  "slugs": {
   "best": "best-tours-in-mirbat",
   "direct": "should-i-book-mirbat-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mirbat"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "via-ferrata-salalah-jabal-samhan-mountain",
    "title": "Via Ferrata Salalah Jabal Samhan Mountain Climbing Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7ac2c013ad13741e71e97a55b27dd279115462608440e9e7c30910d620e52e23.jpeg",
    "duration": "4 hours",
    "p": {
     "1": 88,
     "2": 176,
     "4": 351
    }
   },
   {
    "slug": "salalah-sunset-at-taqah-viewpoint",
    "title": "Salalah Sunset at Taqah Viewpoint",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fc572564f3de899f22a649f6e7bbc92e1ed451569bc28955bcb0962ba4d032f4.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 130,
     "2": 260,
     "4": 520
    }
   },
   {
    "slug": "salalah-jabal-samhan-abseiling-and-hiking",
    "title": "Salalah: Jabal Samhan Abseiling and Hiking Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/727a1db18bb37996cf5f51c3d0ad0e5e9cafe9c1ca6b852ee3b2dd67eeea3348.jpeg",
    "duration": "6 hours",
    "p": {
     "1": 221,
     "2": 442,
     "4": 884
    }
   },
   {
    "slug": "salalah-scuba-diving-discover-omans-hidden",
    "title": "Salalah: Scuba Diving Discover Oman’s hidden underwater gems",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/acc23e84b6f18ddace7bf8dfbb8d0805510ce3bebea5c1723c66d1c21c4e6c33.jpg",
    "duration": "4 hours",
    "p": {
     "1": 390,
     "2": 780,
     "4": 1560
    }
   },
   {
    "slug": "salalah-east-taqah-castle-sumhuram-wadi-dirbat",
    "title": "Salalah East: Taqah Castle, Sumhuram, & Wadi Dirbat Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ae939b22ca72521b0a3ffdfb393660c741d209c25f821fe10433ec69a3c652ca.png",
    "duration": "8 hours",
    "p": {
     "1": 540,
     "2": 562,
     "4": 843
    }
   }
  ]
 },
 {
  "city": "cameron-highlands",
  "name": "Cameron Highlands",
  "country": "malaysia",
  "count": 14,
  "slugs": {
   "best": "best-tours-in-cameron-highlands",
   "direct": "should-i-book-cameron-highlands-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-cameron-highlands"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "magical-blue-tears-night-boat-tour-in-kuala",
    "title": "Magical Blue Tears Night Boat Tour in Kuala Selangor",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a167b57cc1f55d6421bb4b84d7a884feb126e52e7cd8bebc3b4b92afeb4dd706.jpeg",
    "duration": "30 minutes",
    "p": {
     "1": 15,
     "2": 28,
     "4": 55
    }
   },
   {
    "slug": "cameron-highlands-half-day-guided-countryside-tour",
    "title": "Cameron Highlands: Half-Day Guided Countryside Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/164dceebda5f6e06bdd3972414819224ec066819ab6f25484529deb59eec2dd7.png",
    "duration": "4 hours",
    "p": {
     "1": 116,
     "2": 116,
     "4": 149
    }
   },
   {
    "slug": "private-mossy-forest-tea-plantation-4wd-adventure",
    "title": "Private Mossy Forest & Tea Plantation 4WD Adventure",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1394114/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 259,
     "2": 259,
     "4": 259
    }
   },
   {
    "slug": "the-mossy-forest-of-coral-hill-a-private-guided",
    "title": "The Mossy Forest Of Coral Hill. A Private Guided Nature Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1480973/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 311,
     "2": 311,
     "4": 311
    }
   },
   {
    "slug": "singapore-nighttime-city-sightseeing-tour-with",
    "title": "Singapore: Nighttime City Sightseeing Tour with River Cruise",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-825988/img0/1600.webp",
    "duration": "5 hours",
    "p": {
     "1": 389,
     "2": 437,
     "4": 583
    }
   }
  ]
 },
 {
  "city": "udaipur",
  "name": "Udaipur",
  "country": "india",
  "count": 9,
  "slugs": {
   "best": "best-tours-in-udaipur",
   "direct": "should-i-book-udaipur-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-udaipur"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "private-udaipur-city-tour-full-day-with-guide",
    "title": "Private Udaipur City Tour - Full Day with Guide",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/private-udaipur-city-tour-full-day-with-guide/img1/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 20,
     "2": 20,
     "4": 30
    }
   },
   {
    "slug": "city-palace-guided-tour",
    "title": "Book Tour Guide for Udaipur City Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772835278/tours/udaipur/city-palace-guided-tour-0.jpg",
    "duration": "10 hours",
    "p": {
     "1": 20,
     "2": 20,
     "4": 30
    }
   },
   {
    "slug": "lake-pichola-full-day-tour",
    "title": "Udaipur: Private Full-Day Sightseeing Tour with a Tour Guide",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772835270/tours/udaipur/lake-pichola-full-day-tour-0.jpg",
    "duration": "Full day",
    "p": {
     "1": 29,
     "2": 29,
     "4": 29
    }
   },
   {
    "slug": "chittorgarh-fort-full-day-tour",
    "title": "Udaipur : Chittorgarh Fort Day Trip By Car",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772773126/tours/udaipur/tours/udaipur_1772773126385_0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 90,
     "2": 100,
     "4": 140
    }
   },
   {
    "slug": "city-palace-spiritual-tour",
    "title": "Udaipur 2-Day City Tour with Eklingji and Nagda Temple Excursion",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772758263/tours/udaipur/tours/udaipur_1772758263479_0.jpg",
    "duration": "2 days",
    "p": {
     "1": 120,
     "2": 120,
     "4": 150
    }
   }
  ]
 },
 {
  "city": "mumbai",
  "name": "Mumbai",
  "country": "india",
  "count": 8,
  "slugs": {
   "best": "best-tours-in-mumbai",
   "direct": "should-i-book-mumbai-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mumbai"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "mumbai-sightseeing-tour-no-shopping-stops",
    "title": "Mumbai Sightseeing Tour - No Shopping Stops",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789209202/tours/mumbai/tours/mumbai_1789209202144_0.jpg",
    "duration": "4 hours",
    "p": {
     "1": 45,
     "2": 50,
     "4": 136
    }
   },
   {
    "slug": "gateway-of-india-private-tour",
    "title": "Mumbai Private Tour with Elephanta Caves & City Highlights",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772610107/tours/mumbai/tours/mumbai_1772610107315_0.jpg",
    "duration": "10 hours",
    "p": {
     "1": 136,
     "2": 148,
     "4": 190
    }
   },
   {
    "slug": "overnight-taj-mahal-tour-from-mumbai",
    "title": "Overnight Taj Mahal Tour From Mumbai",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773208438/tours/mumbai/tours/mumbai_1773208437875_0.jpg",
    "duration": "2 days",
    "p": {
     "1": 805,
     "2": 1449,
     "4": 2737
    }
   },
   {
    "slug": "same-day-taj-mahal-tour-from-mumbai-by-flight",
    "title": "Same Day Taj Mahal Tour From Mumbai with Flight",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773215424/tours/mumbai/tours/mumbai_1773215423496_0.jpg",
    "duration": "12 hours",
    "p": {
     "1": 899,
     "2": 1618,
     "4": 3057
    }
   }
  ]
 },
 {
  "city": "garni",
  "name": "Garni",
  "country": "armenia",
  "count": 8,
  "slugs": {
   "best": "best-tours-in-garni",
   "direct": "should-i-book-garni-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-garni"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "best-selling-khor-virap-garni-geghard-symphony",
    "title": "Best Selling - Khor Virap, Garni, Geghard, Symphony Stones",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dd21fb17b9e9fcc6542b50d111a884a4ef4582695bac3e55ea5bffcf753ae63f.png",
    "duration": "8 hours",
    "p": {
     "1": 29,
     "2": 58,
     "4": 115
    }
   },
   {
    "slug": "armenia-garni-geghard-symphony-of-stones-azat",
    "title": "Armenia: Garni, Geghard, Symphony of Stones & Azat Reservoir",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3f6367544e2690d713e7686491923f13f9cc41f5445cd784ec8b71c01dd937b1.jpg",
    "duration": "8 hours",
    "p": {
     "1": 147,
     "2": 293,
     "4": 585
    }
   },
   {
    "slug": "girls-trip-in-armenia-garni-temple-geghard",
    "title": "Girls’ Trip in Armenia: Garni Temple, Geghard Monastery",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b003d64e3c235cebb26c10bad0d6f2bc14d9409b77ea84343929313f3fc748cf.jpg",
    "duration": "6 hours",
    "p": {
     "1": 182,
     "2": 416
    }
   },
   {
    "slug": "garni-geghard-and-more-gastro-and-cultural-tour",
    "title": "Garni, Geghard, and more: Gastro and Cultural Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9fb5a5726a81d47853c3decc5693a129db8209de48d1ed56cfd910f3c2458ff3.jpeg",
    "duration": "10 hours",
    "p": {
     "1": 264,
     "2": 410,
     "4": 643
    }
   }
  ]
 },
 {
  "city": "jodhpur",
  "name": "Jodhpur",
  "country": "india",
  "count": 7,
  "slugs": {
   "best": "best-tours-in-jodhpur",
   "direct": "should-i-book-jodhpur-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-jodhpur"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "mehrangarh-fort-guided-tour",
    "title": "Book Tour Guide for Jodhpur City",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772780772/tours/jodhpur/tours/jodhpur_1772780771596_0.jpg",
    "duration": "6 hours",
    "p": {
     "1": 20,
     "2": 20,
     "4": 20
    }
   },
   {
    "slug": "ghanta-ghar-walking-tour",
    "title": "Jodhpur: Blue City Walking Tour By Local Guide.",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772789673/tours/jodhpur/tours/jodhpur_1772789673501_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 25,
     "2": 30,
     "4": 35
    }
   },
   {
    "slug": "mehrangarh-fort-exploration-private-tour",
    "title": "Fort & Indigo Lanes: Private Blue City Exploration of Jodhpur",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1776935112/tours/jodhpur/tours/jodhpur_1776935112364_0.jpg",
    "duration": "6 hours",
    "p": {
     "1": 50,
     "2": 100
    }
   },
   {
    "slug": "thar-desert-guided-tour",
    "title": "From Jodhpur : Enjoy Desert & Camel, Jeep Safari Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772784083/tours/jodhpur/tours/jodhpur_1772784082462_0.jpg",
    "duration": "6 hours",
    "p": {
     "1": 90,
     "2": 100,
     "4": 140
    }
   }
  ]
 },
 {
  "city": "ipoh",
  "name": "Ipoh",
  "country": "malaysia",
  "count": 7,
  "slugs": {
   "best": "best-tours-in-ipoh",
   "direct": "should-i-book-ipoh-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-ipoh"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "lost-world-of-tambun-hot-springs-night-park-ticket",
    "title": "Lost World of Tambun Hot Springs Night Park Ticket",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1501276/img0/1600.webp",
    "duration": "4 hours",
    "p": {
     "1": 45,
     "2": 90,
     "4": 180
    }
   },
   {
    "slug": "ipoh-guided-heritage-walking-tour",
    "title": "Ipoh: Guided Heritage Walking Tour",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1258516/img0/1600.webp",
    "duration": "2 hours",
    "p": {
     "1": 108,
     "2": 156,
     "4": 311
    }
   },
   {
    "slug": "from-ipoh-cameron-highlands-sightseeing-tour",
    "title": "From Ipoh: Cameron Highlands Sightseeing Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/014e19709954d932bd1abea237d24b3ae5187241ff79630a998315771fd1e042.png",
    "duration": "7 hours",
    "p": {
     "1": 173,
     "2": 345,
     "4": 689
    }
   },
   {
    "slug": "ipoh-private-full-day-tour-with-hotel-pickup",
    "title": "Ipoh: Private Full-Day Tour with Hotel Pickup",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/my-1026561/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 345,
     "2": 345,
     "4": 388
    }
   }
  ]
 },
 {
  "city": "bengaluru",
  "name": "Bengaluru",
  "country": "india",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-bengaluru",
   "direct": "should-i-book-bengaluru-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-bengaluru"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "taj-mahal-agra-fort-tour-from-bangalore-by-flight",
    "title": "Taj Mahal and Agra Fort Tour from Bangalore by Flight",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773225693/tours/bengaluru/tours/bengaluru_1773225692451_0.jpg",
    "duration": "12 hours",
    "p": {
     "1": 95,
     "2": 171,
     "4": 323
    }
   },
   {
    "slug": "taj-mahal-overnight-tour-from-bengaluru",
    "title": "From Bangaluru : Visit Taj Mahal Over Night Stay Tour.",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773224228/tours/bengaluru/tours/bengaluru_1773224228294_0.jpg",
    "duration": "2 days",
    "p": {
     "1": 120,
     "2": 120,
     "4": 140
    }
   },
   {
    "slug": "same-day-taj-mahal-tour-from-bengaluru",
    "title": "Same Day Taj Mahal Tour From Bengaluru With Flight",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773217749/tours/bengaluru/tours/bengaluru_1773217748634_0.jpg",
    "duration": "12 hours",
    "p": {
     "1": 750,
     "2": 1350,
     "4": 2550
    }
   },
   {
    "slug": "3-day-taj-mahal-jaipur-tour-from-bangalore-by-flight",
    "title": "3-Day Taj Mahal Sunrise & Pink City Jaipur Tour from Bangalore with Flights",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773300455/tours/bengaluru/tours/bengaluru_1773300454234_0.jpg",
    "duration": "3 days",
    "p": {
     "1": 950,
     "2": 1250,
     "4": 2150
    }
   }
  ]
 },
 {
  "city": "nukus",
  "name": "Nukus",
  "country": "uzbekistan",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-nukus",
   "direct": "should-i-book-nukus-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-nukus"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "nukus-transfer-nukus-to-khiva-via-4-ancient",
    "title": "Nukus: Transfer Nukus to Khiva via 4 Ancient Fortresses",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/21e5c594c8e4d04225ac5617293e015e8c08f626eb1953889db0e9d092d6b078.jpg",
    "duration": "7 hours",
    "p": {
     "1": 168,
     "2": 168,
     "4": 336
    }
   },
   {
    "slug": "from-samarkand-nukus-overnight-tour-with-museum",
    "title": "From Samarkand: Nukus Overnight Tour with Museum Visits",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bf588fb539b3a47a24d5261aa1639b9e1175370e070d7f3f4db77afac200a23d.jpg",
    "duration": "2 days",
    "p": {
     "1": 302,
     "2": 548,
     "4": 877
    }
   },
   {
    "slug": "nukus-expedition-private-tour",
    "title": "Khiva to Aral Sea: 2-Day Private Muynak & Ustyurt Expedition",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fc01eb14034731e7cf901bff28efccbb8efb02d57cbb3c6b52dea88bb8d377ba.jpg",
    "duration": "2 days",
    "p": {
     "1": 735,
     "2": 735,
     "4": 1102
    }
   },
   {
    "slug": "khiva-to-aral-sea-2-day-private-muynak-ustyurt",
    "title": "Khiva to Aral Sea: 2-Day Private Muynak & Ustyurt Adventure",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eca0473b74de5d11064540f9171b854eb2cb947334dfdcc2e72b19b219ccbd01.jpg",
    "duration": "2 days",
    "p": {
     "1": 754,
     "2": 754,
     "4": 1131
    }
   }
  ]
 },
 {
  "city": "champasak",
  "name": "Champasak",
  "country": "laos",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-champasak",
   "direct": "should-i-book-champasak-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-champasak"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "champasak-gardening-workshop-in-a-lao-house-snack",
    "title": "Champasak: Gardening Workshop in a Lao House + Snack",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3dc242516e7766e512d5ae17f2935d5104a74b50c9eb967a0aa4272c861c85c3.jpg",
    "duration": "2 hours",
    "p": {
     "1": 33,
     "2": 65,
     "4": 130
    }
   },
   {
    "slug": "in-champasak-city-tasting-of-lao-specialties",
    "title": "In Champasak City: Tasting of Lao specialties",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ad969dad9b02a0d15b497b5285ab457444527fd3c2336b883213b71071a5b830.jpg",
    "duration": "2 hours",
    "p": {
     "1": 46,
     "2": 91,
     "4": 182
    }
   },
   {
    "slug": "peaceful-yoga-in-a-garden-in-champasak",
    "title": "Peaceful yoga in a garden in Champasak",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8655c61f289f148f7fa894778c1a5c018c533ef2e16d7dc564930864afd4b3c7.jpg",
    "duration": "1 hour",
    "p": {
     "1": 130,
     "2": 260,
     "4": 520
    }
   },
   {
    "slug": "champasak-city-private-sunset-cruise-traditional",
    "title": "Champasak City: Private Sunset Cruise + Traditional Food Tasting",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/537cd3826814d8c075718bc2e9657c2bb7748202573aff32959c739bb03b8cf5.jpg",
    "duration": "3 hours",
    "p": {
     "1": 143,
     "2": 208,
     "4": 312
    }
   }
  ]
 },
 {
  "city": "areni",
  "name": "Areni",
  "country": "armenia",
  "count": 6,
  "slugs": {
   "best": "best-tours-in-areni",
   "direct": "should-i-book-areni-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-areni"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "armenia-entry-ticket-to-magellan-cave-near-areni",
    "title": "Armenia: Entry Ticket to Magellan Cave near Areni",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b9a6f8ad4d53d9c07d466a26762386672e7165822b257fa822f82b2c4bd424b1.jpg",
    "duration": "35 minutes",
    "p": {
     "1": 18,
     "2": 36,
     "4": 71
    }
   },
   {
    "slug": "noravank-monastery-private-tour",
    "title": "Noravank Monastery: Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5f310a95e9f0325dc392247c6f9253e8c3e53c249330ba5209ae3add5d7a339f.jpg",
    "duration": "8 hours",
    "p": {
     "1": 174,
     "2": 174,
     "4": 261
    }
   },
   {
    "slug": "armenia-noravank-monastery-and-jermuk-jeep-tour",
    "title": "Armenia: Noravank Monastery and Jermuk Jeep Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/05a6a6b856a9a9bbf323c027ef1db621565076a6d2c19a7ce3fa8a3bb57b960d.jpeg",
    "duration": "9 hours",
    "p": {
     "1": 322,
     "2": 643,
     "4": 1286
    }
   },
   {
    "slug": "yerevan-2-day-armenian-wine-history-nature-trip",
    "title": "Yerevan: 2-Day Armenian Wine History & Nature Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1520af530115f742ccacbd9ce158da94bb512753ae2997e48ba4e5b14ff148ab.jpg",
    "duration": "2 days",
    "p": {
     "1": 468,
     "2": 494,
     "4": 741
    }
   }
  ]
 },
 {
  "city": "jaisalmer",
  "name": "Jaisalmer",
  "country": "india",
  "count": 5,
  "slugs": {
   "best": "best-tours-in-jaisalmer",
   "direct": "should-i-book-jaisalmer-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-jaisalmer"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "jaisalmer-fort-walking-tour",
    "title": "Jaisalmer Heritage Walk: Journey Through the Golden Past",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772516091/tours/jaisalmer/tours/jaisalmer_1772516090480_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 20,
     "2": 25,
     "4": 30
    }
   },
   {
    "slug": "jaisalmer-fort-certified-guided-tour",
    "title": "Book Licensed and Certified Tour  Guide for Jaisalmer Fort",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773071405/tours/jaisalmer/tours/jaisalmer_1773071405224_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 30,
     "2": 30,
     "4": 30
    }
   },
   {
    "slug": "jaisalmer-fort-heritage-walking-tour",
    "title": "Jaisalmer Heritage Walking Tour With Professional Guide",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773077775/tours/jaisalmer/tours/jaisalmer_1773077775165_0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 75,
     "2": 135,
     "4": 225
    }
   },
   {
    "slug": "jaisalmer-fort-half-day-tour",
    "title": "Highlights of Jaisalmer (Guided Half-Day Tour By Car)",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773068576/tours/jaisalmer/tours/jaisalmer_1773068576305_0.jpg",
    "duration": "6 hours",
    "p": {
     "1": 90,
     "2": 90,
     "4": 120
    }
   },
   {
    "slug": "jaisalmer-fort-guided-tour",
    "title": "From Jaisalmer: Jeep Safari, Camel Ride, Dinner and Folk Dance",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1772886284/tours/jaisalmer/tours/jaisalmer_1772886283716_0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 120,
     "2": 140,
     "4": 255
    }
   }
  ]
 },
 {
  "city": "shamakhi",
  "name": "Shamakhi",
  "country": "azerbaijan",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-shamakhi",
   "direct": "should-i-book-shamakhi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-shamakhi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "a-full-day-shamakhi-and-lahij-private-tour",
    "title": "A Full Day Shamakhi and Lahij Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/927d6354930fcd493ac9f33c4d0d1eb877805e3ec40cb6ddf523b588030ab6e9.jpg",
    "duration": "10 hours",
    "p": {
     "1": 272,
     "2": 544,
     "4": 816
    }
   },
   {
    "slug": "gabala-shamakhi-private-tour",
    "title": "Gabala & Shamakhi Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5548bac136828cfa.jpeg",
    "duration": "13 hours",
    "p": {
     "1": 312,
     "2": 312,
     "4": 468
    }
   },
   {
    "slug": "baku-shamakhi-gabala-baku",
    "title": "Baku - Shamakhi - Gabala - Baku",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd63488a118e08827b1a19be0e94fa8de65f0af51c5ae46c5f41eb4988ec0ace.png",
    "duration": "1 day",
    "p": {
     "1": 418,
     "2": 455,
     "4": 683
    }
   },
   {
    "slug": "from-baku-capybara-alpaca-farm-day-trip-with",
    "title": "From Baku: Capybara & Alpaca Farm Day Trip with Feeding",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/19877f6e0817223778228a7f29104eae4c2f6a7c50a7bd18b69446f5fbdff16e.jpg",
    "duration": "7 hours",
    "p": {
     "1": 507,
     "2": 650,
     "4": 975
    }
   }
  ]
 },
 {
  "city": "quba",
  "name": "Quba",
  "country": "azerbaijan",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-quba",
   "direct": "should-i-book-quba-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-quba"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "khizi-and-shahdag-day-trip-for-winter-or-summer",
    "title": "Khizi and Shahdag: Day Trip for Winter or Summer Sports",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0bffc5764a383d2f845657092541008a8be0481a03ce6f9e07b750f437284926.png",
    "duration": "12 hours",
    "p": {
     "1": 26,
     "2": 52,
     "4": 104
    }
   },
   {
    "slug": "from-quba-quba-cultural-nature-highlights-tour",
    "title": "From Quba: Quba Cultural & Nature Highlights Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/12cb32e637e221740134ee7cb23d961d44b68603851ec3f06d3421f3ef982f0f.jpg",
    "duration": "4 hours",
    "p": {
     "1": 72,
     "2": 84,
     "4": 125
    }
   },
   {
    "slug": "baku-private-khinalig-candy-cane-tour-with",
    "title": "Baku: Private Khinalig & Candy Cane tour with Homemade lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6097e40770c981ee03b29f1b2af4c24b28a5273faf1ba33603ebac94532d942b.jpeg",
    "duration": "12 hours",
    "p": {
     "1": 332,
     "2": 332,
     "4": 540
    }
   },
   {
    "slug": "from-baku-galakhudat-to-khinalig-hiking-tour-lunch",
    "title": "From Baku: Galakhudat to Khinalig Hiking Tour & Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e98c80ad1087e4a0732286cfe1cf42656a6481d631e2766b648e32dba7b5e721.jpg",
    "duration": "12 hours",
    "p": {
     "1": 546,
     "2": 598,
     "4": 910
    }
   }
  ]
 },
 {
  "city": "phonsavan",
  "name": "Phonsavan",
  "country": "laos",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-phonsavan",
   "direct": "should-i-book-phonsavan-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-phonsavan"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "plain-of-jars-day-trip",
    "title": "Plain of Jars Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5f7d0fa5f4579493592d3844f108446c3727060bf178adae41694bda2e895342.jpeg",
    "duration": "1 day",
    "p": {
     "1": 115,
     "2": 229,
     "4": 458
    }
   },
   {
    "slug": "plain-of-jars-share-group-tour",
    "title": "Plain of jars share group tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d5c7fe5cdc5a5627db9308e633dd7e17959f8bd3c7fa86bfb7ff1457630d001.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 129,
     "2": 258,
     "4": 387
    }
   },
   {
    "slug": "plain-of-jars-tour-site-1-2-3-trek",
    "title": "Plain of Jars Tour - Site 1 2 3 - Trek - War Scrap Village",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/09de08022002f83658059ed54c009304174a60814c9bdf2b19922470948d455a.jpg",
    "duration": "6 hours",
    "p": {
     "1": 195,
     "2": 195,
     "4": 293
    }
   },
   {
    "slug": "phonsavan-2-day-trekking-tour-with-homestay-jars",
    "title": "Phonsavan: 2-Day Trekking Tour with Homestay & Jars Site",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a7765cea8d106b7a87e8ede28c78e8045eda57e927eda6dd12e952b67fe14dfe.jpg",
    "duration": "2 days",
    "p": {
     "1": 585,
     "2": 1300,
     "4": 3380
    }
   }
  ]
 },
 {
  "city": "jerash",
  "name": "Jerash",
  "country": "jordan",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-jerash",
   "direct": "should-i-book-jerash-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-jerash"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "jerash-amman-half-day-tour",
    "title": "From Amman : Jerash Half Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/144172c393b62b0a.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 124,
     "2": 126,
     "4": 214
    }
   },
   {
    "slug": "from-amman-jerash-half-day-tour",
    "title": "From Amman : Jerash Half-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a4761913a46095cc.jpeg",
    "duration": "5 hours",
    "p": {
     "1": 138,
     "2": 138,
     "4": 214
    }
   },
   {
    "slug": "from-amman-jerash-and-ajloun-castle-private-tour",
    "title": "From Amman: Jerash and Ajloun Castle Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/050270e632d714a7240d0be8ca5cd9c881a3bd26badd6b2cdae50effecd49fe9.jpg",
    "duration": "1 day",
    "p": {
     "1": 153,
     "2": 287,
     "4": 430
    }
   },
   {
    "slug": "from-amman-jerash-and-ajloun-with-elevated",
    "title": "From Amman: Jerash and Ajloun with elevated classic Lunch",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/86be6b5a727aa913a6a32c0a409a187664ee543d1bdddca63bca7d1ff06f08ce.jpeg",
    "duration": "1 day",
    "p": {
     "1": 208,
     "2": 208,
     "4": 312
    }
   }
  ]
 },
 {
  "city": "fergana",
  "name": "Fergana",
  "country": "uzbekistan",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-fergana",
   "direct": "should-i-book-fergana-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-fergana"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "fergana-valley-tour-to-ancient-civilization-and",
    "title": "Fergana Valley: tour to ancient civilization and traditions",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf2f61b5190bc3f761a1d2bd188a60eca5e5a4af8d95b3f2607a4d709e17fa43.jpg",
    "duration": "7 hours",
    "p": {
     "1": 247,
     "2": 247,
     "4": 371
    }
   },
   {
    "slug": "from-samarkand-seven-lakes-and-khujand-day-trip",
    "title": "From Samarkand: Seven Lakes and Khujand Day Trip",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e0e229e30275ab3d31d6b2d4d47137e240f06e02542de4c87802a04a8bea0de1.jpg",
    "duration": "1 day",
    "p": {
     "1": 351,
     "2": 390,
     "4": 585
    }
   },
   {
    "slug": "ferghana-valley-crafts-tour-silk-and-ceramic",
    "title": "Ferghana Valley, Crafts Tour (Silk and Ceramic)",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2e86455772c79cf03f4d685f8ea224912351012ca43d291d6f45c02406312d7a.png",
    "duration": "3 days",
    "p": {
     "1": 376,
     "2": 752,
     "4": 1191
    }
   },
   {
    "slug": "3-day-fergana-valley-private-tour-with-guide",
    "title": "3-Day Fergana Valley Private Tour with Guide",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3cf804e20b98a80e0237f1e8f1e4663e1da059ebe6a557c2ca9e05a58990e555.jpg",
    "duration": "3 days",
    "p": {
     "1": 468,
     "2": 936,
     "4": 1872
    }
   }
  ]
 },
 {
  "city": "amritsar",
  "name": "Amritsar",
  "country": "india",
  "count": 4,
  "slugs": {
   "best": "best-tours-in-amritsar",
   "direct": "should-i-book-amritsar-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-amritsar"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "golden-temple-food-tour",
    "title": "Flavors of Amritsar Food Walk",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786000036/tours/amritsar/tours/amritsar_1786000036480_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 36,
     "2": 62,
     "4": 114
    }
   },
   {
    "slug": "golden-temple-heritage-tour",
    "title": "Amritsar Heritage & Wagah Border Private Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1785920695/tours/amritsar/tours/amritsar_1785920694715_0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 85,
     "2": 115,
     "4": 175
    }
   },
   {
    "slug": "best-of-the-chandigarh-guided-full-day-city-tour",
    "title": "Best of the Chandigarh (Guided Full Day City Tour)",
    "image": "https://images.asiabylocals.com/asiabylocals/tours/best-of-the-chandigarh-guided-full-day-city-tour/img0/1600.webp",
    "duration": "8 hours",
    "p": {
     "1": 134,
     "2": 268,
     "4": 536
    }
   },
   {
    "slug": "golden-temple-guided-tour",
    "title": "Amritsar: Experience the Authentic Punjabi Village at Sadda Pind",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1785933541/tours/amritsar/tours/amritsar_1785933541036_0.jpg",
    "duration": "6 hours",
    "p": {
     "1": 145,
     "2": 145,
     "4": 245
    }
   }
  ]
 },
 {
  "city": "varanasi",
  "name": "Varanasi",
  "country": "india",
  "count": 3,
  "slugs": {
   "best": "best-tours-in-varanasi",
   "direct": "should-i-book-varanasi-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-varanasi"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "kashi-vishwanath-temple-guided-tour",
    "title": "Book Official Tour Guide For Varanasi with Aarti",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773075295/tours/varanasi/tours/varanasi_1773075295040_0.jpg",
    "duration": "1 day",
    "p": {
     "1": 40,
     "2": 40,
     "4": 50
    }
   },
   {
    "slug": "kashi-vishwanath-temple-full-day-tour",
    "title": "Varanasi : Full Day Priavte Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1771148873/tours/varanasi/tours/varanasi_1771148873318_0.jpg",
    "duration": "Full day",
    "p": {
     "1": 65,
     "2": 65,
     "4": 65
    }
   },
   {
    "slug": "sarnath-full-day-tour",
    "title": "Varanasi : Full Day City Highlights Day Tour & Ganges Boat Ride with Approved Tour Guide",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1774724413/tours/varanasi/tours/varanasi_1774724412862_0.jpg",
    "duration": "10 hours",
    "p": {
     "1": 100,
     "2": 150,
     "4": 250
    }
   }
  ]
 },
 {
  "city": "nazareth",
  "name": "Nazareth",
  "country": "israel",
  "count": 3,
  "slugs": {
   "best": "best-tours-in-nazareth",
   "direct": "should-i-book-nazareth-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-nazareth"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "nazareth-biblical-history-culture-private-tour",
    "title": "Nazareth: Biblical History & Culture Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/64a814011a216.jpeg",
    "duration": "3 hours",
    "p": {
     "1": 439,
     "2": 439,
     "4": 658
    }
   },
   {
    "slug": "nazareth-and-the-sea-of-galilee-private-tour",
    "title": "Nazareth and the Sea of Galilee Private Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3b0bf0bbb70e3e27.jpeg",
    "duration": "8 hours",
    "p": {
     "1": 1596,
     "2": 1596,
     "4": 2394
    }
   },
   {
    "slug": "israel-nazareth-and-sea-of-galilee-private-full",
    "title": "Israel: Nazareth and Sea of Galilee Private Full-Day Tour",
    "image": "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/60a4c86b0c419.jpeg",
    "duration": "10 hours",
    "p": {
     "1": 1611,
     "2": 1611,
     "4": 2417
    }
   }
  ]
 },
 {
  "city": "mathura",
  "name": "Mathura",
  "country": "india",
  "count": 3,
  "slugs": {
   "best": "best-tours-in-mathura",
   "direct": "should-i-book-mathura-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-mathura"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "krishna-janmasthan-temple-guided-tour",
    "title": "Book Official Tour Guide for Mathura & Vridavan",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773143810/tours/mathura/tours/mathura_1773143810659_0.jpg",
    "duration": "4 hours",
    "p": {
     "1": 40,
     "2": 40,
     "4": 40
    }
   },
   {
    "slug": "krishna-janmasthan-temple-vridavan-guided-tour",
    "title": "From Agra: Mathura Vridavan Day Round Trip By Car",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773163246/tours/mathura/tours/mathura_1773163246349_0.jpg",
    "duration": "1 day",
    "p": {
     "1": 90,
     "2": 90,
     "4": 120
    }
   },
   {
    "slug": "krishna-janmasthan-temple-full-day-tour",
    "title": "From Delhi Agra Mathura Same Day Trip",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1773150707/tours/mathura/tours/mathura_1773150706301_0.jpg",
    "duration": "1 day",
    "p": {
     "1": 160,
     "2": 160,
     "4": 200
    }
   }
  ]
 },
 {
  "city": "goa",
  "name": "Goa",
  "country": "india",
  "count": 3,
  "slugs": {
   "best": "best-tours-in-goa",
   "direct": "should-i-book-goa-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-goa"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "basilica-of-bom-jesus-walking-tour",
    "title": "Goa: Panaji Walking Tour, Colonial Heritage & Latin Quarter",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786032741/tours/goa/tours/goa_1786032741227_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 20,
     "2": 40,
     "4": 80
    }
   },
   {
    "slug": "calangute-beach-guided-tour",
    "title": "Goa Organic Mud Bath with Traditional Ayurvedic Sauna",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786034495/tours/goa/tours/goa_1786034495358_0.jpg",
    "duration": "3 hours",
    "p": {
     "1": 70,
     "2": 140,
     "4": 280
    }
   },
   {
    "slug": "baga-beach-half-day-tour",
    "title": "All-Inclusive North Goa Full or Half Day Guided Tour with Pickup",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786012877/tours/goa/tours/goa_1786012876980_0.jpg",
    "duration": "4 hours",
    "p": {
     "1": 100,
     "2": 190,
     "4": 370
    }
   }
  ]
 },
 {
  "city": "aurangabad",
  "name": "Aurangabad",
  "country": "india",
  "count": 3,
  "slugs": {
   "best": "best-tours-in-aurangabad",
   "direct": "should-i-book-aurangabad-tour-direct-or-through-app",
   "cost": "how-much-should-a-private-tour-guide-cost-in-aurangabad"
  },
  "miss": [
   "best",
   "direct",
   "cost"
  ],
  "picks": [
   {
    "slug": "daulatabad-fort-half-day-tour",
    "title": "Aurangabad Half-Day Tour with Private Car & Expert Guide",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786095322/tours/aurangabad/tours/aurangabad_1786095321944_0.jpg",
    "duration": "4 hours",
    "p": {
     "1": 98,
     "2": 100,
     "4": 120
    }
   },
   {
    "slug": "ajanta-caves-guided-tour",
    "title": "Ajanta & Ellora Caves Guided Tour with  Pick Up from City.",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786097623/tours/aurangabad/tours/aurangabad_1786097623072_0.jpg",
    "duration": "12 hours",
    "p": {
     "1": 180,
     "2": 240,
     "4": 380
    }
   },
   {
    "slug": "ajanta-caves-full-day-tour",
    "title": "From Aurangabad: Ajanta & Ellora Caves Full-Day Tour",
    "image": "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786088822/tours/aurangabad/tours/aurangabad_1786088822379_0.jpg",
    "duration": "8 hours",
    "p": {
     "1": 195,
     "2": 195,
     "4": 230
    }
   }
  ]
 }
];

const usd = (n: number) => `USD ${n.toLocaleString('en-US')}`;

const priceLine = (t: Pick) =>
  [`${usd(t.p['1'])} for 1 traveller`, t.p['2'] ? `${usd(t.p['2'])} total for 2` : '', t.p['4'] ? `${usd(t.p['4'])} total for 4` : '']
    .filter(Boolean).join(', ');

const card = (t: Pick) => ({
  slug: t.slug, title: t.title, description: priceLine(t), price: `From ${usd(t.p['1'])}`, duration: t.duration, image: t.image,
});

const link = (c: City, slug: string, text: string) => `[${text}](/${c.country}/${c.city}/${slug})`;

function wrap(page: Omit<CityInfoData, 'jsonLd' | 'faqs'> & { faqs: { q: string; a: string }[] }): CityInfoData {
  return {
    ...page,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  };
}

function bestPage(c: City): CityInfoData {
  const [low] = c.picks;
  const high = c.picks[c.picks.length - 1];
  return wrap({
    title: `Best Tours in ${c.name}: Compared by Price and Length`,
    seoTitle: `Best Tours in ${c.name} 2026, Compared`,
    description: `${c.picks.length} ${c.name} tours compared with real listed prices and durations, from ${usd(low.p['1'])} for one traveller.`,
    heroImage: low.image,
    sections: [
      { title: 'The Short Answer', content: `Among the ${c.name} tours we list, the examples below run from ${usd(low.p['1'])} to ${usd(high.p['1'])} for one traveller. They differ in length, route and what is included, so compare what each day actually covers before comparing the price.` },
      ...c.picks.map((t) => ({ title: t.title, content: `${t.duration ? `Listed duration: ${t.duration}. ` : ''}Listed price: ${priceLine(t)}. Open the tour page for the inclusions, exclusions and options.`, tourCard: card(t) })),
      { title: 'Before You Book', content: `Check the starting point (some tours listed under ${c.name} start in another city), whether entrance tickets and meals are included, and the price for your exact group size. You can also read ${link(c, c.slugs.cost, `what a private tour costs in ${c.name}`)} and ${link(c, c.slugs.direct, 'whether to book direct or through an app')}.` },
    ],
    faqs: [
      { q: `What is the cheapest of these ${c.name} tours?`, a: `${low.title}, listed from ${usd(low.p['1'])} for one traveller.` },
      { q: `Do prices change with group size in ${c.name}?`, a: 'Yes. Each tour page shows the price for your number of travellers before you book.' },
    ],
  });
}

function directPage(c: City): CityInfoData {
  const a = c.picks[0];
  const b = c.picks[Math.floor(c.picks.length / 2)];
  return wrap({
    title: `Should You Book a ${c.name} Tour Direct or Through an App?`,
    seoTitle: `${c.name} Tours: Book Direct or Through an App?`,
    description: `What matters more than direct vs. app when booking in ${c.name}: whether a real person answers your question before you pay.`,
    heroImage: b.image,
    sections: [
      { title: 'The Real Question', content: `Booking direct can cut out middlemen, and a platform can give you a payment record and support. Neither label tells you whether anyone will answer a specific question about your ${c.name} date **before you pay**. That is the thing to test.` },
      { title: 'Questions Worth Asking First', content: `Take **${a.title}** as an example. Ask:\n\n1. Where exactly does it start, and is pickup from my hotel included?\n2. Are entrance tickets, meals and transport included in the price for my group size?\n3. What happens, and what do I get back, if the operator cannot run it on my date?\n\nA clear, specific answer is a good sign. A vague or missing one is a reason to wait.`, tourCard: card(a) },
      { title: 'How This Works With AsiaByLocals', content: `You can ask about any ${c.name} tour on WhatsApp (+91 84495 38716) or at info@asiabylocals.com before booking. We confirm with the local operator, and refund in full if they cannot take your date. We do not claim to be the cheapest option. See our [trust and licensing FAQ](/about-us), or start with the ${link(c, c.slugs.best, `${c.name} tour comparison`)}.`, tourCard: card(b) },
    ],
    faqs: [
      { q: `Is it better to book a ${c.name} tour direct or through an app?`, a: 'Neither is automatically better. Check that a real person answers a specific question before you pay, and that the refund terms are clear.' },
      { q: `Can I ask AsiaByLocals a question before booking in ${c.name}?`, a: 'Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com.' },
    ],
  });
}

function costPage(c: City): CityInfoData {
  const [low] = c.picks;
  const high = c.picks[c.picks.length - 1];
  return wrap({
    title: `How Much Should a Private Tour or Guide Cost in ${c.name}?`,
    seoTitle: `Private Tour Cost in ${c.name} 2026`,
    description: `Real listed ${c.name} tour prices for 1, 2 and 4 travellers, and what makes them differ.`,
    heroImage: high.image,
    sections: [
      { title: 'The Short Answer', content: `There is no single guide rate. The ${c.name} examples below range from ${usd(low.p['1'])} to ${usd(high.p['1'])} for one traveller, because they include very different things: length, vehicle, distance, tickets and activities.` },
      ...c.picks.map((t) => ({ title: `${usd(t.p['1'])}: ${t.title}`, content: `${priceLine(t)}.${t.duration ? ` Listed duration: ${t.duration}.` : ''}`, tourCard: card(t) })),
      { title: 'How to Compare Fairly', content: `Compare the total for **your** group size, not the headline price for one person. Then check what is inside it: guide, transport, entrance tickets, meals and pickup. These are listed tour prices, not a standalone guide-only rate. For help choosing, see the ${link(c, c.slugs.best, `${c.name} tour comparison`)}.` },
    ],
    faqs: [
      { q: `How much does a tour cost in ${c.name}?`, a: `The examples compared here start at ${usd(low.p['1'])} and go up to ${usd(high.p['1'])} for one traveller.` },
      { q: 'Is it cheaper per person with a bigger group?', a: 'Often, but not for every tour. Check the total shown for your group size on each tour page.' },
    ],
  });
}

export function getLowCityAiContent(slug: string): CityInfoData | null {
  for (const c of CITIES) {
    if (slug === c.slugs.best && c.miss.includes('best')) return bestPage(c);
    if (slug === c.slugs.direct && c.miss.includes('direct')) return directPage(c);
    if (slug === c.slugs.cost && c.miss.includes('cost')) return costPage(c);
  }
  return null;
}

/** "city/slug" of every page above, so the tour route can tell them apart from tour slugs. */
export const AI_PAGE_PATHS = new Set(CITIES.flatMap((c) => c.miss.map((k) => `${c.city}/${c.slugs[k as keyof City['slugs']]}`)));
