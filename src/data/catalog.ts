import {CategoryInfo, ChatMessage, Order, PaymentCard, Product, UserProfile} from '../types';

export const IMAGES = {
  sushi: import.meta.env.BASE_URL + 'src/assets/images/sushi_set_platter_1797265181156.jpg',
  burger: import.meta.env.BASE_URL + 'src/assets/images/burger_combo_meal_1797265179768.jpg',
  foodBanner: import.meta.env.BASE_URL + 'src/assets/images/food_table_spread_1797265181358.jpg',
  groceriesBanner: import.meta.env.BASE_URL + 'src/assets/images/groceries_fresh_produce_1797265180833.jpg',
  clothesBanner: import.meta.env.BASE_URL + 'src/assets/images/clothes_boutique_rack_1797265181769.jpg',
  sneakers: import.meta.env.BASE_URL + 'src/assets/images/casual_sneakers_studio_1797265182029.jpg',
};

export const CATEGORIES: CategoryInfo[] = [
  {id: 'food', title: 'Food', image: IMAGES.foodBanner},
  {id: 'groceries', title: 'Groceries', image: IMAGES.groceriesBanner},
  {id: 'clothes', title: 'Clothes', image: IMAGES.clothesBanner},
  {id: 'pharmacy', title: 'Pharmacy', illustrationKey: 'pharmacy_banner'},
  {id: 'flowers', title: 'Flowers & Gifts', illustrationKey: 'flowers_banner'},
];

export const PRODUCTS: Product[] = [
  {
    id: 'ma-si-48',
    categoryId: 'food',
    name: 'Ma Si - 48 pcs',
    shortDesc: 'Mixed sushi set, perfect for a group.',
    fullDesc:
      'Large set of 6 varieties of sushi rolls with salmon, crab, cucumber and crispy tempura. Served with soy sauce, pickled ginger and wasabi.',
    price: 1699,
    image: IMAGES.sushi,
    rating: 4.8,
    reviewCount: 184,
    popular: true,
    reviews: [
      {id: 'r1', author: 'Aigerim', rating: 5, comment: 'Very tasty, fast delivery!'},
      {id: 'r2', author: 'Bakyt', rating: 4.5, comment: 'Portions are big, recommend!'},
    ],
  },
  {
    id: 'samder-burger',
    categoryId: 'food',
    name: 'Samder Burger Combo',
    shortDesc: 'Burger, fries and drink combo.',
    fullDesc:
      'Crispy chicken fillet burger (original or spicy), 1 crispy chicken drumstick, standard french fries, signature dipping sauce and 0.5L cold cola.',
    price: 649,
    image: IMAGES.burger,
    rating: 4.7,
    reviewCount: 215,
    popular: true,
    reviews: [
      {id: 'r3', author: 'Aigerim', rating: 5, comment: 'Hot and crispy every time!'},
      {id: 'r4', author: 'Bakyt', rating: 4.5, comment: 'Great value combo meal.'},
    ],
  },
  {
    id: 'pepperoni-pizza',
    categoryId: 'food',
    name: 'Pepperoni Pizza',
    shortDesc: 'Classic pepperoni with cheese and tomato sauce.',
    fullDesc:
      'Hand-stretched stone-baked dough topped with rich San Marzano tomato sauce, mozzarella cheese and spicy pepperoni slices.',
    price: 799,
    image: IMAGES.foodBanner,
    illustrationKey: 'pizza',
    rating: 4.9,
    reviewCount: 162,
    reviews: [
      {id: 'r5', author: 'Nurlan', rating: 5, comment: 'Best crust in Bishkek!'},
      {id: 'r6', author: 'Alina', rating: 5, comment: 'Arrived piping hot in 25 mins.'},
    ],
  },
  {
    id: 'pasta-carbonara',
    categoryId: 'food',
    name: 'Pasta Carbonara',
    shortDesc: 'Creamy pasta with bacon and cheese.',
    fullDesc:
      'Al dente rigatoni tossed in silky parmesan sauce with smoked beef bacon, cracked black pepper and fresh basil.',
    price: 590,
    illustrationKey: 'pasta',
    rating: 4.6,
    reviewCount: 98,
    reviews: [
      {id: 'r7', author: 'Bermet', rating: 5, comment: 'Super creamy and rich flavor.'},
    ],
  },
  {
    id: 'chicken-nuggets',
    categoryId: 'food',
    name: 'Chicken Nuggets',
    shortDesc: 'Golden crispy chicken bites with sauce.',
    fullDesc:
      'Tender whole-breast chicken nuggets fried to a golden crunch, served with honey mustard and sweet chili dipping sauces.',
    price: 420,
    illustrationKey: 'nuggets',
    rating: 4.5,
    reviewCount: 74,
    reviews: [
      {id: 'r8', author: 'Timur', rating: 4.5, comment: 'Kids loved these nuggets!'},
    ],
  },
  {
    id: 'breakfast-box',
    categoryId: 'groceries',
    name: 'Breakfast Box',
    shortDesc: 'Croissants, jam, juice and yogurt.',
    fullDesc:
      'Fresh morning bakery bundle including warm butter croissants, berry jam, Belgian waffle, Greek yogurt with berries and fresh juice.',
    price: 520,
    illustrationKey: 'breakfast',
    rating: 4.8,
    reviewCount: 112,
    reviews: [
      {id: 'r9', author: 'Aigerim', rating: 5, comment: 'Very tasty, fast delivery!'},
      {id: 'r10', author: 'Bakyt', rating: 4.5, comment: 'Portions are big, recommend!'},
    ],
  },
  {
    id: 'fruit-mix',
    categoryId: 'groceries',
    name: 'Fruit Mix',
    shortDesc: 'Fresh seasonal fruits selection.',
    fullDesc:
      'Handpicked apples, sweet red grapes, oranges, bananas and seasonal berries packed fresh daily from local orchards.',
    price: 480,
    illustrationKey: 'fruit',
    rating: 4.7,
    reviewCount: 83,
    reviews: [
      {id: 'r11', author: 'Madina', rating: 5, comment: 'All fruits were super sweet.'},
    ],
  },
  {
    id: 'veggie-pack',
    categoryId: 'groceries',
    name: 'Veggie Pack',
    shortDesc: 'Vegetable mix for salad or cooking.',
    fullDesc:
      'Crisp organic broccoli, bell peppers, tomatoes, cucumbers, leafy spinach and fresh herbs ready for everyday meals.',
    price: 360,
    image: IMAGES.groceriesBanner,
    illustrationKey: 'veggie',
    rating: 4.6,
    reviewCount: 64,
    reviews: [
      {id: 'r12', author: 'Kanykei', rating: 4.5, comment: 'Crisp and fresh vegetables.'},
    ],
  },
  {
    id: 'snack-mix',
    categoryId: 'groceries',
    name: 'Snack Mix',
    shortDesc: 'Chips, nuts and crunchy snacks.',
    fullDesc:
      'Curated movie-night box featuring roasted almonds, sea-salt kettle chips, pretzels and dried fruit bites.',
    price: 290,
    illustrationKey: 'snack',
    rating: 4.5,
    reviewCount: 51,
    reviews: [
      {id: 'r13', author: 'Azamat', rating: 4.5, comment: 'Great snack bundle!'},
    ],
  },
  {
    id: 'everyday-bag',
    categoryId: 'clothes',
    name: 'Everyday Bag',
    shortDesc: 'Stylish everyday shoulder bag.',
    fullDesc:
      'Structured minimalist canvas & vegan-leather tote bag with interior laptop sleeve and adjustable shoulder strap.',
    price: 1890,
    illustrationKey: 'bag',
    rating: 4.8,
    reviewCount: 47,
    reviews: [
      {id: 'r14', author: 'Cholpon', rating: 5, comment: 'Fits my laptop and looks chic.'},
    ],
  },
  {
    id: 'summer-dress',
    categoryId: 'clothes',
    name: 'Summer Dress',
    shortDesc: 'Light dress perfect for going out.',
    fullDesc:
      'Breathable cotton-linen midi dress with relaxed tailored waist and soft neutral drape.',
    price: 2250,
    image: IMAGES.clothesBanner,
    illustrationKey: 'dress',
    rating: 4.7,
    reviewCount: 39,
    reviews: [
      {id: 'r15', author: 'Meerim', rating: 5, comment: 'Lovely fabric and true to size.'},
    ],
  },
  {
    id: 'oversize-hoodie',
    categoryId: 'clothes',
    name: 'Oversize Hoodie',
    shortDesc: 'Warm and comfortable everyday hoodie.',
    fullDesc:
      'Heavyweight brushed fleece hoodie in soft heather tones with dropped shoulders and kangaroo pocket.',
    price: 1650,
    illustrationKey: 'hoodie',
    rating: 4.9,
    reviewCount: 92,
    reviews: [
      {id: 'r16', author: 'Daniyar', rating: 5, comment: 'Super cozy and thick cotton.'},
    ],
  },
  {
    id: 'casual-sneakers',
    categoryId: 'clothes',
    name: 'Casual Sneakers',
    shortDesc: 'Comfortable everyday sneakers.',
    fullDesc:
      'Breathable mesh and suede low-top athletic sneakers with cushioned air sole for all-day walking comfort.',
    price: 2750,
    image: IMAGES.sneakers,
    rating: 4.5,
    reviewCount: 120,
    reviews: [
      {id: 'r17', author: 'Aigerim', rating: 5, comment: 'Very tasty, fast delivery!'},
      {id: 'r18', author: 'Bakyt', rating: 4.5, comment: 'Portions are big, recommend!'},
    ],
  },
  {
    id: 'first-aid-kit',
    categoryId: 'pharmacy',
    name: 'First Aid Kit',
    shortDesc: 'Bandages, antiseptic, plasters and more.',
    fullDesc:
      'Compact home and travel emergency kit containing sterile gauze, antiseptic wipes, adhesive bandages, tweezers and medical tape.',
    price: 610,
    illustrationKey: 'firstaid',
    rating: 4.9,
    reviewCount: 144,
    reviews: [
      {id: 'r19', author: 'Gulnara', rating: 5, comment: 'Everything well organized inside.'},
    ],
  },
  {
    id: 'vitamin-c',
    categoryId: 'pharmacy',
    name: 'Vitamin C Complex',
    shortDesc: 'Daily immune support effervescent tablets.',
    fullDesc:
      'High-absorption Vitamin C 1000mg + Zinc citrus tablets to support daily energy and seasonal immunity.',
    price: 450,
    illustrationKey: 'vitamins',
    rating: 4.7,
    reviewCount: 89,
    reviews: [
      {id: 'r20', author: 'Rustam', rating: 5, comment: 'Delivered in 20 minutes.'},
    ],
  },
  {
    id: 'hand-sanitizer',
    categoryId: 'pharmacy',
    name: 'Hand Sanitizer',
    shortDesc: 'Aloe vera moisturizing pocket gel.',
    fullDesc:
      '70% alcohol gentle cleansing gel enriched with soothing aloe extract and vitamin E, 100ml travel bottle.',
    price: 190,
    illustrationKey: 'sanitizer',
    rating: 4.6,
    reviewCount: 62,
    reviews: [],
  },
  {
    id: 'pink-rose-bouquet',
    categoryId: 'flowers',
    name: 'Pink Rose Bouquet',
    shortDesc: 'Fresh pink garden roses wrapped neatly.',
    fullDesc:
      '15 hand-tied blush pink Ecuadorian roses with eucalyptus stems in matte kraft wrap and satin ribbon.',
    price: 1850,
    illustrationKey: 'roses',
    rating: 4.9,
    reviewCount: 138,
    reviews: [
      {id: 'r21', author: 'Eldar', rating: 5, comment: 'My mom loved the fresh roses!'},
    ],
  },
  {
    id: 'gift-chocolate-box',
    categoryId: 'flowers',
    name: 'Gift Chocolate Box',
    shortDesc: 'Assorted Belgian pralines with ribbon.',
    fullDesc:
      '24-piece luxury dark and milk chocolate truffle assortment crafted with roasted hazelnut and caramel.',
    price: 790,
    illustrationKey: 'chocolate',
    rating: 4.8,
    reviewCount: 77,
    reviews: [
      {id: 'r22', author: 'Asel', rating: 5, comment: 'Beautiful gift packaging.'},
    ],
  },
];

export const PROMO_CARDS = [
  {
    id: 'free-delivery',
    title: 'Free delivery',
    subtitle: 'On orders over 1500 сом',
    gradient: 'from-[#8B27C9] to-[#A43BE0]',
  },
  {
    id: 'sushi-discount',
    title: '-20% for sushi',
    subtitle: 'Every Friday from 18:00',
    gradient: 'from-[#6D28D9] to-[#8B27C9]',
  },
  {
    id: 'groceries-fast',
    title: 'Groceries in 30 min',
    subtitle: 'Fresh products to your door',
    gradient: 'from-[#7E22CE] to-[#9333EA]',
  },
];

export const INITIAL_USER: UserProfile = {
  name: 'Sezim',
  email: 'demo@example.com',
  phone: '0000000000',
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1002',
    trackingCode: 'FD-48291',
    status: 'Pending',
    createdAtLabel: '21 Dec 2025 at 2:30 PM',
    mode: 'delivery',
    addressLabel: 'Bishkek, Kyrgyzstan',
    stepIndex: 3,
    total: 6277,
    items: [
      {
        productId: 'pepperoni-pizza',
        name: 'Pepperoni Pizza',
        shortDesc: 'Classic pepperoni with cheese and tomato sauce.',
        price: 799,
        quantity: 3,
        image: IMAGES.foodBanner,
        illustrationKey: 'pizza',
      },
      {
        productId: 'breakfast-box',
        name: 'Breakfast Box',
        shortDesc: 'Croissants, jam, juice and yogurt.',
        price: 520,
        quantity: 1,
        illustrationKey: 'breakfast',
      },
      {
        productId: 'casual-sneakers',
        name: 'Casual Sneakers',
        shortDesc: 'Comfortable everyday sneakers.',
        price: 2750,
        quantity: 1,
        image: IMAGES.sneakers,
      },
      {
        productId: 'first-aid-kit',
        name: 'First Aid Kit',
        shortDesc: 'Bandages, antiseptic, plasters and more.',
        price: 610,
        quantity: 1,
        illustrationKey: 'firstaid',
      },
    ],
  },
];

export const INITIAL_CARDS: PaymentCard[] = [
  {
    id: 'card-1',
    brand: 'Visa',
    last4: '1234',
    holder: 'Jane Doe',
    isDefault: true,
  },
  {
    id: 'card-2',
    brand: 'MasterCard',
    last4: '5678',
    holder: 'Jane Doe',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'courier',
    text: 'Hello! Your package is on its way and will be with you soon. Please allow 15-20 minutes for delivery.',
    time: '14.31',
  },
  {
    id: 'm2',
    sender: 'user',
    text: 'Okay, thank you!',
    time: '14.40',
  },
  {
    id: 'm3',
    sender: 'user',
    text: "I'll be home waiting for delivery.",
    time: '14.40',
  },
];

export const SUPPORT_FAQS = [
  {
    id: 'faq-1',
    q: 'How do I change my address?',
    a: 'Go to Home -> Delivery/Carryout and choose your location again. You can also edit saved address in your account.',
  },
  {
    id: 'faq-2',
    q: 'Can I cancel an order?',
    a: "If the order hasn't been accepted by a courier yet, you can cancel from Orders. Otherwise, contact support.",
  },
  {
    id: 'faq-3',
    q: "I didn't receive my order",
    a: 'Open Tracker to see the status, then contact support with your order number.',
  },
];

export const PHOTO_GALLERY_PRESETS = [
  {id: 'g1', label: 'Wildflowers', url: IMAGES.foodBanner},
  {id: 'g2', label: 'Fresh Basket', url: IMAGES.groceriesBanner},
  {id: 'g3', label: 'Boutique', url: IMAGES.clothesBanner},
  {id: 'g4', label: 'Sneakers', url: IMAGES.sneakers},
  {id: 'g5', label: 'Sushi Platter', url: IMAGES.sushi},
  {id: 'g6', label: 'Burger Meal', url: IMAGES.burger},
];

export function formatSom(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} som`;
}
