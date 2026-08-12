// YatraMitra - Student Travel & Hostels Dataset (India)

const DESTINATIONS = [
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "North",
    category: "Adventure",
    vibe: "Adventure & Thrills",
    heroImg: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    adventureScore: 9.8,
    viewScore: 9.2,
    avgBudgetPerDay: 1200, // in INR
    bestMonths: "Sept - Nov, Mar - May",
    tagline: "Yoga Capital & White Water Rafting Hub",
    description: "Nestled along the holy Ganges and Himalayan foothills, Rishikesh is India's ultimate student adventure paradise for white water rafting, cliff jumping, bungee jumping, and riverside camping.",
    nearestTransit: "Haridwar Railway Station (25 km) | Dehradun Airport (20 km)",
    highlights: [
      "16km / 26km White Water Rafting on River Ganga",
      "83m Bungee Jumping at Jumpin Heights",
      "Sunset Ganga Aarti at Parmarth Niketan & Triveni Ghat",
      "Cafes like Little Buddha, Beatles Ashram & Freedom Cafe",
      "Neer Garh & Patna Waterfall Treks"
    ],
    hostels: [
      {
        name: "Zostel Rishikesh (Laxman Jhula)",
        type: "Hostel / Backpackers",
        dormRate: 550,
        privateRate: 1800,
        rating: 4.8,
        distance: "300m from Laxman Jhula",
        amenities: ["Free High-Speed Wi-Fi", "Rooftop Cafe", "Co-working Space", "Game Room", "Rafting Desk"],
        safetyRating: "5.0/5 (Verified Safe for Solo & Women)",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43210",
        bookingUrl: "#"
      },
      {
        name: "The Hosteller Rishikesh Tapovan",
        type: "Hostel / Backpackers",
        dormRate: 480,
        privateRate: 1600,
        rating: 4.7,
        distance: "500m from Tapovan Circle",
        amenities: ["Swimming Pool", "Bonfire Nights", "Free Wi-Fi", "In-house Cafe", "Scooter Rental"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43211",
        bookingUrl: "#"
      },
      {
        name: "Shiv Shakti Hostel & Stays",
        type: "Budget Stay / Homestay",
        dormRate: 380,
        privateRate: 1200,
        rating: 4.5,
        distance: "200m from Main Market",
        amenities: ["Kitchenette Access", "Hot Water 24/7", "Yoga Terrace", "Luggage Storage"],
        safetyRating: "4.7/5",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43212",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "gokarna",
    name: "Gokarna",
    state: "Karnataka",
    region: "South",
    category: "Views",
    vibe: "Beach Trekking & Serenity",
    heroImg: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    adventureScore: 8.5,
    viewScore: 9.7,
    avgBudgetPerDay: 1100,
    bestMonths: "Oct - March",
    tagline: "Unspoiled Beaches & Coastal Cliff Treks",
    description: "A chill, low-budget alternative to Goa with legendary cliff treks connecting Kudle, Om, Half Moon, and Paradise beaches surrounded by the Arabian Sea.",
    nearestTransit: "Gokarna Road Railway Station (9 km) | Goa Dabolim Airport (140 km)",
    highlights: [
      "5-Beach Coastal Cliff Trek (Kudle to Paradise Beach)",
      "Bioluminescent Waters at Nirvana Beach (Seasonal)",
      "Sunset views at Om Beach Rock Point",
      "Shack cafes with seafood & banana pancakes",
      "Camping under stars at Paradise Beach"
    ],
    hostels: [
      {
        name: "Zostel Gokarna (Cliffside)",
        type: "Hostel / Backpackers",
        dormRate: 600,
        privateRate: 2100,
        rating: 4.9,
        distance: "Overlooking Kudle Beach Cliff",
        amenities: ["Ocean View Terrace", "Open Air Cinema", "Free Wi-Fi", "Beach Access Path", "Cafe"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43213",
        bookingUrl: "#"
      },
      {
        name: "Hostelbox Gokarna Main Beach",
        type: "Hostel / Backpackers",
        dormRate: 450,
        privateRate: 1400,
        rating: 4.6,
        distance: "100m from Main Beach",
        amenities: ["Hammocks Zone", "Free Breakfast", "Self-Cook Kitchen", "Lockers"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43214",
        bookingUrl: "#"
      },
      {
        name: "Namaste Cafe Beach Huts",
        type: "Budget Stay / Beach Shack",
        dormRate: 400,
        privateRate: 1500,
        rating: 4.6,
        distance: "Right on Om Beach",
        amenities: ["Beachfront Dining", "Continuous Sea Breeze", "Chilled Vibe", "First Aid"],
        safetyRating: "4.7/5",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43215",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "kasol-tosh",
    name: "Kasol & Tosh",
    state: "Himachal Pradesh",
    region: "North",
    category: "Views",
    vibe: "Parvati Valley & Mountain Treks",
    heroImg: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    adventureScore: 9.1,
    viewScore: 9.8,
    avgBudgetPerDay: 950,
    bestMonths: "Mar - June, Sept - Nov",
    tagline: "Mini Israel of India & Himalayan Gateways",
    description: "Nestled in the lush pine forests of Parvati Valley along the roaring Parvati River, Kasol and Tosh offer surreal views, Israeli delicacies, and famous trekking routes like Kheer Ganga.",
    nearestTransit: "Bhuntar Airport/Bus Stop (31 km) | Chandigarh Rly Stn (280 km)",
    highlights: [
      "Kheerganga Trek with Natural Hot Water Spring Bath",
      "Tosh & Chalal Pine Forest Walks",
      "Grahan Village Cultural Trek",
      "Authentic Falafel & Hummus at Evergreen & Moonlight Cafe",
      "Star Gaze at Manikaran Sahib Riverside"
    ],
    hostels: [
      {
        name: "The Hosteller Kasol",
        type: "Hostel / Backpackers",
        dormRate: 500,
        privateRate: 1700,
        rating: 4.8,
        distance: "Riverfront Parvati Valley",
        amenities: ["River Sound Patio", "Cozy Fireplace", "Music Nights", "Free Wi-Fi", "Trek Guides"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43216",
        bookingUrl: "#"
      },
      {
        name: "Nomads Hostel Tosh",
        type: "Budget Stay / Backpackers",
        dormRate: 400,
        privateRate: 1300,
        rating: 4.7,
        distance: "Top of Tosh Village",
        amenities: ["Glacier Peak Views", "Wood Fire Heating", "Homecooked Maggi & Chai", "Trek Support"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43217",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "goa-north",
    name: "Goa (Anjuna & Arambol)",
    state: "Goa",
    region: "West",
    category: "Beaches",
    vibe: "Sun, Sand, Music & Backpacking",
    heroImg: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
    rating: 4.7,
    adventureScore: 8.8,
    viewScore: 9.0,
    avgBudgetPerDay: 1350,
    bestMonths: "Nov - April",
    tagline: "India's Ultimate Student Beach Escape",
    description: "From cliffside flea markets in Anjuna to drum circles at Arambol Sweet Water Lake, North Goa delivers cheap scooter rentals, beach shacks, watersports, and unforgettable vibes.",
    nearestTransit: "Thivim Rly Stn (18 km) | MOPA Airport (28 km) / Dabolim (45 km)",
    highlights: [
      "Watersports (Parasailing, Jet Ski) at Calangute/Baga",
      "Sunset drum circles & Sweet Water Lake at Arambol",
      "Chapora Fort (Dil Chahta Hai point) panoramic views",
      "Anjuna Flea Market & Curlies beach shack",
      "Scooter road trip along coastal roads"
    ],
    hostels: [
      {
        name: "Zostel Anjuna Goa",
        type: "Hostel / Backpackers",
        dormRate: 550,
        privateRate: 2000,
        rating: 4.8,
        distance: "800m from Anjuna Beach",
        amenities: ["Pool", "Gaming Room", "Scooter Rental Desk", "Bar & Bistro", "High-Speed Wi-Fi"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43218",
        bookingUrl: "#"
      },
      {
        name: "Pappi Chulo Hostel Anjuna",
        type: "Hostel / Backpackers",
        dormRate: 450,
        privateRate: 1500,
        rating: 4.6,
        distance: "500m from Ozran Beach",
        amenities: ["Psychedelic Art Yard", "Pet Friendly", "BBQ Nights", "Community Kitchen"],
        safetyRating: "4.7/5",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43219",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South",
    category: "Views",
    vibe: "Mist, Tea Gardens & Green Valleys",
    heroImg: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    adventureScore: 7.9,
    viewScore: 9.9,
    avgBudgetPerDay: 1050,
    bestMonths: "Sept - May",
    tagline: "Kashmir of South India & Rolling Tea Hills",
    description: "Endless emerald tea plantations, mist-shrouded peaks, wild elephant trails, and breathtaking viewpoints make Munnar an unbeatable budget photography trip for students.",
    nearestTransit: "Aluva Railway Station (110 km) | Cochin Int'l Airport (105 km)",
    highlights: [
      "Top Station 360-Degree Mountain View Above Clouds",
      "Lakkom Waterfalls & Eravikulam National Park Nilgiri Tahr",
      "Kolukkumalai Sunrise Jeep Safari (World's Highest Organic Tea Estate)",
      "Attukad Waterfall Trek & Tea Tasting",
      "Campfire under starry sky in Suryanelli"
    ],
    hostels: [
      {
        name: "Zostel Munnar",
        type: "Hostel / Backpackers",
        dormRate: 650,
        privateRate: 2200,
        rating: 4.9,
        distance: "Surrounded by Tea Plantations",
        amenities: ["360 Tea Garden View", "Jeep Safari Desk", "Hot Showers", "Hammock Garden"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43220",
        bookingUrl: "#"
      },
      {
        name: "Lost Hostels Munnar",
        type: "Hostel / Homestay",
        dormRate: 500,
        privateRate: 1400,
        rating: 4.7,
        distance: "2 km from Munnar Town",
        amenities: ["Self-Cook Kitchen", "Campfire", "Free Wi-Fi", "Local Spice Garden"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43221",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "spiti-valley",
    name: "Spiti Valley",
    state: "Himachal Pradesh",
    region: "North",
    category: "Adventure",
    vibe: "High Altitude Cold Desert Expedition",
    heroImg: "https://images.unsplash.com/photo-1609828913637-a55d99748577?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    adventureScore: 9.9,
    viewScore: 10.0,
    avgBudgetPerDay: 1400,
    bestMonths: "June - October",
    tagline: "The Middle Land & World's Highest Postal Office",
    description: "Rugged lunar landscapes, ancient Buddhist monasteries perched on cliff edges, turquoise high-altitude lakes, and starry nights in the heart of the Trans-Himalayas.",
    nearestTransit: "Shimla/Manali HRTC Bus Service | Chandigarh Railway Station (400 km)",
    highlights: [
      "Chandratal Lake (Moon Lake) Camping & Stargazing",
      "Key Monastery & Komic (World's Highest Motorable Village)",
      "Hikkim Post Office - Send a postcard from 14,567 ft!",
      "Chicham Bridge (Highest Bridge in Asia)",
      "Pin Valley National Park & Mudh Village Trek"
    ],
    hostels: [
      {
        name: "Zostel Kaza (Spiti)",
        type: "Hostel / Backpackers",
        dormRate: 700,
        privateRate: 2400,
        rating: 4.9,
        distance: "Heart of Kaza Market",
        amenities: ["Oxygen Cylinder Backup", "Tibet Style Cafe", "Solar Heated Water", "Star Stargazing Deck"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43222",
        bookingUrl: "#"
      },
      {
        name: "Spiti Horizon Homestay & Stays",
        type: "Local Homestay",
        dormRate: 500,
        privateRate: 1300,
        rating: 4.7,
        distance: "Langza Fossil Village",
        amenities: ["Homecooked Spitian Food (Thukpa & Butter Tea)", "Traditional Bughari Heater", "Warm Hospitality"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43223",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "meghalaya",
    name: "Meghalaya (Cherrapunji & Dawki)",
    state: "Meghalaya",
    region: "North-East",
    category: "Adventure",
    vibe: "Abode of Clouds, Root Bridges & Glass Waters",
    heroImg: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80",
    rating: 5.0,
    adventureScore: 9.6,
    viewScore: 9.9,
    avgBudgetPerDay: 1300,
    bestMonths: "Oct - April (Boating), July - Sept (Monsoon Falls)",
    tagline: "Living Root Bridges & Crystal Clear Umngot River",
    description: "Trek down 3,000 steps to the UNESCO Double Decker Living Root Bridge, boat on the glass-like Umngot river in Dawki, and explore deep limestone caves.",
    nearestTransit: "Guwahati Railway Station (100 km to Shillong) | Shillong Airport",
    highlights: [
      "Nongriat Double Decker Living Root Bridge & Rainbow Falls Trek",
      "Dawki Umngot River Boating (Floating boats effect)",
      "Wei Sawdong 3-Tier Waterfall Viewpoint",
      "Mawsmai & Arwah Caving Adventure",
      "Mawlynnong - Cleanest Village in Asia"
    ],
    hostels: [
      {
        name: "Bygones Backpackers Hostel Shillong",
        type: "Hostel / Backpackers",
        dormRate: 500,
        privateRate: 1600,
        rating: 4.8,
        distance: "Laitumkhrah, Shillong",
        amenities: ["Acoustic Guitar Corner", "Shared Kitchen", "Sumptuous Khasi Breakfast", "Taxi Pooling Desk"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43224",
        bookingUrl: "#"
      },
      {
        name: "Dawki Riverside Camping & Stays",
        type: "Adventure Camp / Homestay",
        dormRate: 650,
        privateRate: 1500,
        rating: 4.7,
        distance: "Right on Dawki Riverbed",
        amenities: ["Campfire & Kayaking", "Barbecue Setup", "Tents with Sleeping Bags", "River Swimming"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43225",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "varkala",
    name: "Varkala",
    state: "Kerala",
    region: "South",
    category: "Views",
    vibe: "Red Cliffs, Waves & Yoga Cafes",
    heroImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    adventureScore: 8.3,
    viewScore: 9.6,
    avgBudgetPerDay: 1150,
    bestMonths: "Nov - March",
    tagline: "Red Cliff Coastline & Surfing Paradise",
    description: "Unique geological red clay cliffs bordering the Arabian sea. Ideal for student surf lessons, cliff-edge smoothie bowl cafes, and watching golden sunsets.",
    nearestTransit: "Varkala Sivagiri Rly Stn (3 km) | Trivandrum Int'l Airport (42 km)",
    highlights: [
      "Varkala North Cliff Sunset Promenade Walk",
      "Beginner Surfing Lessons at Black Beach",
      "Kayaking in Kapil Backwaters & Lake",
      "Jatayupara Earth Center (World's Largest Bird Sculpture)",
      "Ayurvedic Massage & Beach Yoga"
    ],
    hostels: [
      {
        name: "The Hosteller Varkala Cliff",
        type: "Hostel / Backpackers",
        dormRate: 550,
        privateRate: 1800,
        rating: 4.8,
        distance: "North Cliff Walkway",
        amenities: ["Cliff View Cafe", "Surf Board Rental", "Co-working Space", "High Speed Wi-Fi"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43226",
        bookingUrl: "#"
      },
      {
        name: "Zostel Varkala",
        type: "Hostel / Backpackers",
        dormRate: 650,
        privateRate: 2200,
        rating: 4.9,
        distance: "150m from Black Beach",
        amenities: ["Plunge Pool", "Outdoor Hammocks", "Self Kitchen", "Sunset Deck"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43227",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    region: "South",
    category: "Heritage",
    vibe: "Ancient Boulders, Ruins & Hippie Island",
    heroImg: "https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    adventureScore: 8.7,
    viewScore: 9.5,
    avgBudgetPerDay: 900,
    bestMonths: "Oct - March",
    tagline: "UNESCO Vijayanagara Empire & Bouldering Haven",
    description: "A surreal landscape of giant granite boulders, 15th-century Vijayanagara ruins, coracle boat rides across Tungabhadra, and magical sunsets atop Matanga Hill.",
    nearestTransit: "Hosapete Junction Rly Stn (13 km) | Hubballi Airport (145 km)",
    highlights: [
      "Matanga Hill & Hemakuta Hill Sunset Point",
      "Tungabhadra River Coracle (Basket Boat) Ride",
      "Rent a Moped/Bicycle & ride through ruins & paddy fields",
      "Virupaksha Temple, Stone Chariot & Elephant Stables",
      "Bouldering workshops with local rock climbers"
    ],
    hostels: [
      {
        name: "Hostel Hippo Hampi",
        type: "Hostel / Backpackers",
        dormRate: 450,
        privateRate: 1200,
        rating: 4.7,
        distance: "Sanapur Lake Road",
        amenities: ["Bicycle Rental", "Chill Lounge", "Coracle Tour Desk", "Free Wi-Fi"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43228",
        bookingUrl: "#"
      },
      {
        name: "Goan Corner Stays Hampi",
        type: "Budget Stay / Backpackers",
        dormRate: 400,
        privateRate: 1100,
        rating: 4.6,
        distance: "Near Mango Tree Road",
        amenities: ["Hammocks among Paddy Fields", "Rock Climbing Mats", "Israeli & Indian Food"],
        safetyRating: "4.7/5",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43229",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "leh-ladakh",
    name: "Leh Ladakh",
    state: "Ladakh",
    region: "North",
    category: "Adventure",
    vibe: "Land of High Passes & Azure Lakes",
    heroImg: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1000&q=80",
    rating: 4.9,
    adventureScore: 10.0,
    viewScore: 10.0,
    avgBudgetPerDay: 1600,
    bestMonths: "May - September",
    tagline: "The Ultimate Bucket-List Bike Expedition",
    description: "Ride across Khardung La (17,582 ft), gaze at the color-shifting Pangong Tso Lake, camp at Nubra Valley sand dunes, and experience Himalayan warmth.",
    nearestTransit: "Kushok Bakula Rimpoche Airport Leh (IXL) | Manali/Srinagar Highway",
    highlights: [
      "Pangong Tso & Tso Moriri High-Altitude Blue Lakes",
      "Khardung La & Chang La Mountain Passes",
      "Bactrian Double Hump Camel Ride in Nubra Valley",
      "Magnetic Hill Gravity Defying Optical Illusion",
      "Monastery Circuit: Thiksey, Hemis & Diskit"
    ],
    hostels: [
      {
        name: "The Hosteller Leh",
        type: "Hostel / Backpackers",
        dormRate: 650,
        privateRate: 2300,
        rating: 4.8,
        distance: "1 km from Leh Main Bazaar",
        amenities: ["Acclimatization Lounge", "Bike Rental Tie-ups", "Hot Showers 24/7", "Oxygen Tank"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43230",
        bookingUrl: "#"
      },
      {
        name: "Woosah Hostel Leh",
        type: "Hostel / Backpackers",
        dormRate: 550,
        privateRate: 1800,
        rating: 4.7,
        distance: "Near Shanti Stupa Walkway",
        amenities: ["Bonfire Terrace", "Stargazing Nights", "Community Dinners", "Free High-Speed Wi-Fi"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43231",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    region: "East",
    category: "Views",
    vibe: "Queen of the Hills & Kanchenjunga Peak",
    heroImg: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80",
    rating: 4.7,
    adventureScore: 8.4,
    viewScore: 9.7,
    avgBudgetPerDay: 1100,
    bestMonths: "Oct - Dec, Mar - May",
    tagline: "Toy Train Heritage & Golden Sunrise Views",
    description: "Famous for its UNESCO Heritage DHR Steam Toy Train, aromatic orthodox tea, and breathtaking dawn views of Mt. Kanchenjunga glowing in gold.",
    nearestTransit: "New Jalpaiguri Rly Stn (NJP - 70 km) | Bagdogra Airport (68 km)",
    highlights: [
      "Tiger Hill 4:00 AM Sunrise over Mt. Kanchenjunga",
      "UNESCO Joyride on Steam Engine Toy Train to Ghoom",
      "Batasia Loop & Himalayan Mountaineering Institute (HMI)",
      "Hot Thukpa & Momos at Kunga & Glenary's Bakery",
      "Sandakphu Singalila Ridge Trek (View 4 of 5 highest world peaks)"
    ],
    hostels: [
      {
        name: "The Hosteller Darjeeling",
        type: "Hostel / Backpackers",
        dormRate: 600,
        privateRate: 1900,
        rating: 4.8,
        distance: "400m from Chowrasta Mall Road",
        amenities: ["Kanchenjunga View Balcony", "Hot Chocolate Lounge", "Free Wi-Fi", "Game Room"],
        safetyRating: "4.9/5",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43232",
        bookingUrl: "#"
      },
      {
        name: "Zostel Darjeeling",
        type: "Hostel / Backpackers",
        dormRate: 700,
        privateRate: 2200,
        rating: 4.9,
        distance: "Near Gandhi Road",
        amenities: ["Cozy Reading Attic", "Tea Tasting Sessions", "Local Sightseeing Taxi Desk"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43233",
        bookingUrl: "#"
      }
    ]
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "West",
    category: "Heritage",
    vibe: "City of Lakes, Palaces & Sunset Ghats",
    heroImg: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
    rating: 4.8,
    adventureScore: 7.8,
    viewScore: 9.6,
    avgBudgetPerDay: 1000,
    bestMonths: "Sept - March",
    tagline: "Venice of the East on a Student Budget",
    description: "Immerse yourself in royal architecture, romantic lake boat rides, rooftop acoustic sessions, and sunset views over Lake Pichola.",
    nearestTransit: "Udaipur City Railway Station (3 km) | Maharana Pratap Airport (22 km)",
    highlights: [
      "Sunset Boat Ride on Lake Pichola to Jagmandir",
      "Ambrai Ghat & Gangaur Ghat Evening Chilling",
      "Monsoon Palace (Sajjangarh) Hilltop Sunset View",
      "City Palace Complex & Vintage Car Collection",
      "Rooftop Rajasthani Thali & Folk Dance at Bagore Ki Haveli"
    ],
    hostels: [
      {
        name: "Zostel Udaipur",
        type: "Hostel / Backpackers",
        dormRate: 550,
        privateRate: 1900,
        rating: 4.9,
        distance: "Overlooking Lake Pichola",
        amenities: ["Lake View Rooftop Restaurant", "Pool Table", "Sunset Yoga", "Boating Tours"],
        safetyRating: "5.0/5",
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43234",
        bookingUrl: "#"
      },
      {
        name: "Moustache Hostel Udaipur",
        type: "Hostel / Backpackers",
        dormRate: 480,
        privateRate: 1600,
        rating: 4.7,
        distance: "Near Jagdish Temple",
        amenities: ["Heritage Haveli Vibe", "Free Wi-Fi", "Puppet Shows", "Scooter Rental"],
        safetyRating: "4.8/5",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        phone: "+91 98765 43235",
        bookingUrl: "#"
      }
    ]
  }
];

const PREBUILT_ITINERARIES = [
  {
    id: "itinerary-rishikesh",
    title: "3-Day Rishikesh Extreme Adventure Plan",
    destId: "rishikesh",
    estBudget: 3400,
    days: [
      {
        day: 1,
        heading: "Arrival & Laxman Jhula Vibe",
        activities: [
          "Check in at Zostel/Hosteller by 11:00 AM",
          "Lunch at Beatles Cafe (Veg lasagna & cold coffee) - ₹350",
          "Explore Beatles Ashram ruins & graffiti walls - ₹150 entry",
          "Evening Sunset Ganga Aarti at Triveni Ghat - Free",
          "Dinner at Chotiwala Dhaba - ₹250"
        ]
      },
      {
        day: 2,
        heading: "River Rafting & Cliff Jumping",
        activities: [
          "Morning 16km Shivpuri to Laxman Jhula Rafting - ₹800",
          "Cliff jumping & maggi break at Maggi Point - ₹150",
          "Afternoon rest & rooftop chill at hostel",
          "Sunset hike to Neer Garh Waterfall - ₹50",
          "Campfire & live music at hostel yard - Free"
        ]
      },
      {
        day: 3,
        heading: "Bungee Thrill & Departure",
        activities: [
          "Early morning 83m Bungee Jump at Jumpin Heights - ₹3700 (Optional thrill)",
          "Souvenir shopping at Tapovan Market (Rudraksha, Bohemian pants)",
          "Board evening overnight bus/train back home"
        ]
      }
    ]
  },
  {
    id: "itinerary-gokarna",
    title: "4-Day Gokarna Beach & Cliff Trek Plan",
    destId: "gokarna",
    estBudget: 4200,
    days: [
      {
        day: 1,
        heading: "Reach & Kudle Sunset",
        activities: [
          "Arrive at Gokarna Road station & auto to Kudle Beach - ₹200",
          "Check into cliffside hostel",
          "Lunch at Cafe 1987 - ₹300",
          "Beach volleyball & sunset over Kudle Beach cliff - Free",
          "Seafood/Pizza dinner at Namaste Cafe - ₹400"
        ]
      },
      {
        day: 2,
        heading: "The 5-Beach Cliff Trek",
        activities: [
          "7:00 AM Start Beach Trek: Kudle → Om Beach → Half Moon → Paradise Beach",
          "Coracle boat ride from Paradise back to Om Beach - ₹200",
          "Chill at Om Beach Rock viewpoint",
          "Night stargazing & campfire at hostel"
        ]
      },
      {
        day: 3,
        heading: "Mirjan Fort & Waterfalls",
        activities: [
          "Rent moped/scooter for ₹400/day (split with friend)",
          "Ride to historic green Mirjan Fort - Free entry",
          "Yana Caves & Vibhooti Waterfalls splash trek - ₹100",
          "Local fish curry thali at Pai Hotel - ₹180"
        ]
      },
      {
        day: 4,
        heading: "Temple Walk & Departure",
        activities: [
          "Visit Mahabaleshwar Temple & Main Beach market",
          "Pack souvenirs & catch evening bus/train"
        ]
      }
    ]
  }
];

const STUDENT_HACKS = [
  {
    title: "IRCTC Student Concession Trick",
    tag: "Train Hack",
    description: "Students traveling to educational tours or home can avail up to 50% concession on IRCTC Sleeper class tickets by submitting an institution voucher issued by college admin."
  },
  {
    title: "Hostel Pass & Membership Perks",
    tag: "Stay Hack",
    description: "Get Zostel Passport or Hosteller Membership card to get flat 10-15% discount on all bookings nationwide, plus free extra night on birthday month."
  },
  {
    title: "Off-Season & Buffer Cash Secret",
    tag: "Budget Hack",
    description: "Travel right after peak seasons (e.g. Sept in Himachal, March in Goa) for 40% lower stay rates and negotiable scooter rentals!"
  },
  {
    title: "Group Food Splitting Hack",
    tag: "Food Hack",
    description: "Always order 2 Thalis + 1 extra rice for a group of 3 at highway dhabas! Gives maximum quantity at 30% lesser cost than individual dishes."
  }
];
