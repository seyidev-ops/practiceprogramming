// FoodieHub sample data. In Module 3 this same data moves into MongoDB.
const FOODIEHUB_DATA = {
  "locations": [
    {
      "location_id": 1,
      "name": "Lagos",
      "country": "Nigeria"
    },
    {
      "location_id": 2,
      "name": "Nairobi",
      "country": "Kenya"
    },
    {
      "location_id": 3,
      "name": "Mumbai",
      "country": "India"
    },
    {
      "location_id": 4,
      "name": "London",
      "country": "United Kingdom"
    }
  ],
  "mealtypes": [
    {
      "mealtype_id": 1,
      "name": "Breakfast",
      "content": "Start your day with a hearty breakfast",
      "image": "images/meal-breakfast.svg"
    },
    {
      "mealtype_id": 2,
      "name": "Lunch",
      "content": "Quick and filling lunch spots near you",
      "image": "images/meal-lunch.svg"
    },
    {
      "mealtype_id": 3,
      "name": "Dinner",
      "content": "Sit-down dinners for friends and family",
      "image": "images/meal-dinner.svg"
    },
    {
      "mealtype_id": 4,
      "name": "Snacks",
      "content": "Bites and treats for any time of day",
      "image": "images/meal-snacks.svg"
    },
    {
      "mealtype_id": 5,
      "name": "Drinks",
      "content": "Smoothies, coffee, juice and more",
      "image": "images/meal-drinks.svg"
    },
    {
      "mealtype_id": 6,
      "name": "Nightlife",
      "content": "Late-night spots with music and food",
      "image": "images/meal-nightlife.svg"
    }
  ],
  "cuisines": [
    {
      "cuisine_id": 1,
      "name": "African"
    },
    {
      "cuisine_id": 2,
      "name": "Indian"
    },
    {
      "cuisine_id": 3,
      "name": "Chinese"
    },
    {
      "cuisine_id": 4,
      "name": "Italian"
    },
    {
      "cuisine_id": 5,
      "name": "Fast Food"
    }
  ],
  "restaurants": [
    {
      "restaurant_id": 1,
      "name": "Mama Put Kitchen",
      "location_id": 1,
      "city": "Lagos",
      "locality": "Yaba",
      "address": "11 Yaba Road, Lagos",
      "cuisine_ids": [
        1
      ],
      "cuisines": [
        "African"
      ],
      "mealtype_ids": [
        2,
        3
      ],
      "min_price": 12,
      "rating": 4.5,
      "contact": "+1 555 0101",
      "image": "images/restaurant-jollof.svg",
      "menu": [
        {
          "item_id": 101,
          "name": "Jollof Rice & Chicken",
          "price": 8,
          "veg": false,
          "description": "Smoky party-style jollof"
        },
        {
          "item_id": 102,
          "name": "Pounded Yam & Egusi",
          "price": 9,
          "veg": false,
          "description": "Rich melon seed soup"
        },
        {
          "item_id": 103,
          "name": "Fried Plantain",
          "price": 3,
          "veg": true,
          "description": "Sweet ripe dodo"
        },
        {
          "item_id": 104,
          "name": "Zobo Drink",
          "price": 2,
          "veg": true,
          "description": "Hibiscus cooler"
        }
      ]
    },
    {
      "restaurant_id": 2,
      "name": "Suya Spot",
      "location_id": 1,
      "city": "Lagos",
      "locality": "Lekki",
      "address": "12 Lekki Road, Lagos",
      "cuisine_ids": [
        1,
        5
      ],
      "cuisines": [
        "African",
        "Fast Food"
      ],
      "mealtype_ids": [
        4,
        6
      ],
      "min_price": 9,
      "rating": 4.2,
      "contact": "+1 555 0102",
      "image": "images/restaurant-grill.svg",
      "menu": [
        {
          "item_id": 201,
          "name": "Beef Suya",
          "price": 6,
          "veg": false,
          "description": "Spicy grilled skewers"
        },
        {
          "item_id": 202,
          "name": "Chicken Suya",
          "price": 6,
          "veg": false,
          "description": "Yaji-spiced chicken"
        },
        {
          "item_id": 203,
          "name": "Masa",
          "price": 3,
          "veg": true,
          "description": "Fluffy rice cakes"
        },
        {
          "item_id": 204,
          "name": "Chapman",
          "price": 3,
          "veg": true,
          "description": "Fruity mocktail"
        }
      ]
    },
    {
      "restaurant_id": 3,
      "name": "Lagos Pasta House",
      "location_id": 1,
      "city": "Lagos",
      "locality": "Victoria Island",
      "address": "13 Victoria Island Road, Lagos",
      "cuisine_ids": [
        4
      ],
      "cuisines": [
        "Italian"
      ],
      "mealtype_ids": [
        3
      ],
      "min_price": 35,
      "rating": 4,
      "contact": "+1 555 0103",
      "image": "images/restaurant-pasta.svg",
      "menu": [
        {
          "item_id": 301,
          "name": "Spaghetti Bolognese",
          "price": 14,
          "veg": false,
          "description": "Slow-cooked beef ragu"
        },
        {
          "item_id": 302,
          "name": "Margherita Pizza",
          "price": 12,
          "veg": true,
          "description": "Tomato, basil, mozzarella"
        },
        {
          "item_id": 303,
          "name": "Tiramisu",
          "price": 7,
          "veg": true,
          "description": "Coffee-soaked dessert"
        }
      ]
    },
    {
      "restaurant_id": 4,
      "name": "Golden Wok Lagos",
      "location_id": 1,
      "city": "Lagos",
      "locality": "Ikeja",
      "address": "14 Ikeja Road, Lagos",
      "cuisine_ids": [
        3
      ],
      "cuisines": [
        "Chinese"
      ],
      "mealtype_ids": [
        2,
        3
      ],
      "min_price": 22,
      "rating": 3.8,
      "contact": "+1 555 0104",
      "image": "images/restaurant-noodles.svg",
      "menu": [
        {
          "item_id": 401,
          "name": "Chicken Fried Rice",
          "price": 9,
          "veg": false,
          "description": "Wok-tossed with egg"
        },
        {
          "item_id": 402,
          "name": "Veg Spring Rolls",
          "price": 5,
          "veg": true,
          "description": "Crispy rolls"
        },
        {
          "item_id": 403,
          "name": "Sweet & Sour Fish",
          "price": 12,
          "veg": false,
          "description": "Tangy glaze"
        }
      ]
    },
    {
      "restaurant_id": 5,
      "name": "Nyama Choma Grill",
      "location_id": 2,
      "city": "Nairobi",
      "locality": "Westlands",
      "address": "15 Westlands Road, Nairobi",
      "cuisine_ids": [
        1
      ],
      "cuisines": [
        "African"
      ],
      "mealtype_ids": [
        3,
        6
      ],
      "min_price": 28,
      "rating": 4.6,
      "contact": "+1 555 0105",
      "image": "images/restaurant-grill.svg",
      "menu": [
        {
          "item_id": 501,
          "name": "Nyama Choma",
          "price": 13,
          "veg": false,
          "description": "Roasted goat ribs"
        },
        {
          "item_id": 502,
          "name": "Ugali & Sukuma",
          "price": 5,
          "veg": true,
          "description": "Maize meal with greens"
        },
        {
          "item_id": 503,
          "name": "Kachumbari",
          "price": 3,
          "veg": true,
          "description": "Fresh tomato salad"
        }
      ]
    },
    {
      "restaurant_id": 6,
      "name": "Java Corner",
      "location_id": 2,
      "city": "Nairobi",
      "locality": "CBD",
      "address": "16 CBD Road, Nairobi",
      "cuisine_ids": [
        5
      ],
      "cuisines": [
        "Fast Food"
      ],
      "mealtype_ids": [
        1,
        5
      ],
      "min_price": 8,
      "rating": 4.1,
      "contact": "+1 555 0106",
      "image": "images/restaurant-coffee.svg",
      "menu": [
        {
          "item_id": 601,
          "name": "Kenyan AA Coffee",
          "price": 3,
          "veg": true,
          "description": "Single-origin brew"
        },
        {
          "item_id": 602,
          "name": "Breakfast Burger",
          "price": 6,
          "veg": false,
          "description": "Egg, beef, cheese"
        },
        {
          "item_id": 603,
          "name": "Mandazi",
          "price": 2,
          "veg": true,
          "description": "Sweet fried dough"
        }
      ]
    },
    {
      "restaurant_id": 7,
      "name": "Spice Route Nairobi",
      "location_id": 2,
      "city": "Nairobi",
      "locality": "Kilimani",
      "address": "17 Kilimani Road, Nairobi",
      "cuisine_ids": [
        2
      ],
      "cuisines": [
        "Indian"
      ],
      "mealtype_ids": [
        2,
        3
      ],
      "min_price": 18,
      "rating": 4.3,
      "contact": "+1 555 0107",
      "image": "images/restaurant-curry.svg",
      "menu": [
        {
          "item_id": 701,
          "name": "Butter Chicken",
          "price": 10,
          "veg": false,
          "description": "Creamy tomato curry"
        },
        {
          "item_id": 702,
          "name": "Paneer Tikka",
          "price": 9,
          "veg": true,
          "description": "Char-grilled cottage cheese"
        },
        {
          "item_id": 703,
          "name": "Garlic Naan",
          "price": 2,
          "veg": true,
          "description": "Tandoor bread"
        }
      ]
    },
    {
      "restaurant_id": 8,
      "name": "Dragon Gate",
      "location_id": 2,
      "city": "Nairobi",
      "locality": "Karen",
      "address": "18 Karen Road, Nairobi",
      "cuisine_ids": [
        3
      ],
      "cuisines": [
        "Chinese"
      ],
      "mealtype_ids": [
        3,
        6
      ],
      "min_price": 55,
      "rating": 4.4,
      "contact": "+1 555 0108",
      "image": "images/restaurant-noodles.svg",
      "menu": [
        {
          "item_id": 801,
          "name": "Peking Duck",
          "price": 25,
          "veg": false,
          "description": "Crispy duck pancakes"
        },
        {
          "item_id": 802,
          "name": "Dim Sum Platter",
          "price": 15,
          "veg": false,
          "description": "Chef selection"
        },
        {
          "item_id": 803,
          "name": "Mapo Tofu",
          "price": 9,
          "veg": true,
          "description": "Sichuan spice"
        }
      ]
    },
    {
      "restaurant_id": 9,
      "name": "Bombay Breakfast Club",
      "location_id": 3,
      "city": "Mumbai",
      "locality": "Bandra",
      "address": "19 Bandra Road, Mumbai",
      "cuisine_ids": [
        2
      ],
      "cuisines": [
        "Indian"
      ],
      "mealtype_ids": [
        1
      ],
      "min_price": 7,
      "rating": 4.7,
      "contact": "+1 555 0109",
      "image": "images/restaurant-breakfast.svg",
      "menu": [
        {
          "item_id": 901,
          "name": "Masala Dosa",
          "price": 3,
          "veg": true,
          "description": "Crispy crepe, potato filling"
        },
        {
          "item_id": 902,
          "name": "Poha",
          "price": 2,
          "veg": true,
          "description": "Flattened rice, peanuts"
        },
        {
          "item_id": 903,
          "name": "Masala Chai",
          "price": 1,
          "veg": true,
          "description": "Spiced milk tea"
        },
        {
          "item_id": 904,
          "name": "Egg Bhurji Pav",
          "price": 3,
          "veg": false,
          "description": "Spiced scrambled eggs"
        }
      ]
    },
    {
      "restaurant_id": 10,
      "name": "Vada Pav Express",
      "location_id": 3,
      "city": "Mumbai",
      "locality": "Andheri",
      "address": "20 Andheri Road, Mumbai",
      "cuisine_ids": [
        2,
        5
      ],
      "cuisines": [
        "Indian",
        "Fast Food"
      ],
      "mealtype_ids": [
        4
      ],
      "min_price": 4,
      "rating": 4,
      "contact": "+1 555 0110",
      "image": "images/restaurant-snacks.svg",
      "menu": [
        {
          "item_id": 1001,
          "name": "Vada Pav",
          "price": 1,
          "veg": true,
          "description": "Mumbai burger"
        },
        {
          "item_id": 1002,
          "name": "Pav Bhaji",
          "price": 3,
          "veg": true,
          "description": "Buttery veg mash"
        },
        {
          "item_id": 1003,
          "name": "Cutting Chai",
          "price": 1,
          "veg": true,
          "description": "Half-glass tea"
        }
      ]
    },
    {
      "restaurant_id": 11,
      "name": "Trattoria Mumbai",
      "location_id": 3,
      "city": "Mumbai",
      "locality": "Colaba",
      "address": "21 Colaba Road, Mumbai",
      "cuisine_ids": [
        4
      ],
      "cuisines": [
        "Italian"
      ],
      "mealtype_ids": [
        3,
        6
      ],
      "min_price": 42,
      "rating": 4.2,
      "contact": "+1 555 0111",
      "image": "images/restaurant-pasta.svg",
      "menu": [
        {
          "item_id": 1101,
          "name": "Penne Arrabbiata",
          "price": 11,
          "veg": true,
          "description": "Spicy tomato sauce"
        },
        {
          "item_id": 1102,
          "name": "Wood-fired Pepperoni",
          "price": 14,
          "veg": false,
          "description": "Classic pizza"
        },
        {
          "item_id": 1103,
          "name": "Panna Cotta",
          "price": 6,
          "veg": true,
          "description": "Vanilla cream"
        }
      ]
    },
    {
      "restaurant_id": 12,
      "name": "Hakka House",
      "location_id": 3,
      "city": "Mumbai",
      "locality": "Powai",
      "address": "22 Powai Road, Mumbai",
      "cuisine_ids": [
        3
      ],
      "cuisines": [
        "Chinese"
      ],
      "mealtype_ids": [
        2,
        4
      ],
      "min_price": 15,
      "rating": 3.9,
      "contact": "+1 555 0112",
      "image": "images/restaurant-noodles.svg",
      "menu": [
        {
          "item_id": 1201,
          "name": "Hakka Noodles",
          "price": 5,
          "veg": true,
          "description": "Indo-Chinese classic"
        },
        {
          "item_id": 1202,
          "name": "Chilli Chicken",
          "price": 7,
          "veg": false,
          "description": "Spicy and saucy"
        },
        {
          "item_id": 1203,
          "name": "Manchurian",
          "price": 6,
          "veg": true,
          "description": "Veg balls in gravy"
        }
      ]
    },
    {
      "restaurant_id": 13,
      "name": "The Full English",
      "location_id": 4,
      "city": "London",
      "locality": "Camden",
      "address": "23 Camden Road, London",
      "cuisine_ids": [
        5
      ],
      "cuisines": [
        "Fast Food"
      ],
      "mealtype_ids": [
        1,
        2
      ],
      "min_price": 24,
      "rating": 4.3,
      "contact": "+1 555 0113",
      "image": "images/restaurant-breakfast.svg",
      "menu": [
        {
          "item_id": 1301,
          "name": "Full English Breakfast",
          "price": 12,
          "veg": false,
          "description": "Eggs, beans, sausage, toast"
        },
        {
          "item_id": 1302,
          "name": "Avocado Toast",
          "price": 8,
          "veg": true,
          "description": "Sourdough, chilli flakes"
        },
        {
          "item_id": 1303,
          "name": "Flat White",
          "price": 3,
          "veg": true,
          "description": "Velvety coffee"
        }
      ]
    },
    {
      "restaurant_id": 14,
      "name": "Brick Lane Curry",
      "location_id": 4,
      "city": "London",
      "locality": "Shoreditch",
      "address": "24 Shoreditch Road, London",
      "cuisine_ids": [
        2
      ],
      "cuisines": [
        "Indian"
      ],
      "mealtype_ids": [
        3,
        6
      ],
      "min_price": 32,
      "rating": 4.5,
      "contact": "+1 555 0114",
      "image": "images/restaurant-curry.svg",
      "menu": [
        {
          "item_id": 1401,
          "name": "Chicken Tikka Masala",
          "price": 13,
          "veg": false,
          "description": "British-Indian favourite"
        },
        {
          "item_id": 1402,
          "name": "Lamb Rogan Josh",
          "price": 15,
          "veg": false,
          "description": "Kashmiri spices"
        },
        {
          "item_id": 1403,
          "name": "Chana Masala",
          "price": 9,
          "veg": true,
          "description": "Chickpea curry"
        }
      ]
    },
    {
      "restaurant_id": 15,
      "name": "Soho Noodle Bar",
      "location_id": 4,
      "city": "London",
      "locality": "Soho",
      "address": "25 Soho Road, London",
      "cuisine_ids": [
        3
      ],
      "cuisines": [
        "Chinese"
      ],
      "mealtype_ids": [
        2,
        3
      ],
      "min_price": 26,
      "rating": 4.1,
      "contact": "+1 555 0115",
      "image": "images/restaurant-noodles.svg",
      "menu": [
        {
          "item_id": 1501,
          "name": "Beef Ramen",
          "price": 14,
          "veg": false,
          "description": "Rich broth"
        },
        {
          "item_id": 1502,
          "name": "Veg Gyoza",
          "price": 7,
          "veg": true,
          "description": "Pan-fried dumplings"
        },
        {
          "item_id": 1503,
          "name": "Bubble Tea",
          "price": 5,
          "veg": true,
          "description": "Taro milk tea"
        }
      ]
    },
    {
      "restaurant_id": 16,
      "name": "Jollof & Co",
      "location_id": 4,
      "city": "London",
      "locality": "Peckham",
      "address": "26 Peckham Road, London",
      "cuisine_ids": [
        1
      ],
      "cuisines": [
        "African"
      ],
      "mealtype_ids": [
        2,
        3,
        6
      ],
      "min_price": 19,
      "rating": 4.6,
      "contact": "+1 555 0116",
      "image": "images/restaurant-jollof.svg",
      "menu": [
        {
          "item_id": 1601,
          "name": "Jollof Rice & Beef",
          "price": 11,
          "veg": false,
          "description": "West African favourite"
        },
        {
          "item_id": 1602,
          "name": "Puff Puff",
          "price": 4,
          "veg": true,
          "description": "Sweet dough balls"
        },
        {
          "item_id": 1603,
          "name": "Ginger Beer",
          "price": 3,
          "veg": true,
          "description": "Homemade and fiery"
        }
      ]
    }
  ]
};
