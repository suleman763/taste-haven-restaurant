import { MenuItem, Review, FAQItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: "s1",
    name: "Golden Crust Bruschetta",
    description: "Grilled sourdough rubbed with garlic, topped with heirloom cherry tomatoes, fresh stracciatella, and drizzled with gold-infused 25-year aged balsamic.",
    price: 16.00,
    category: "starters",
    image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    calories: 320,
    dietary: ["Vegetarian"]
  },
  {
    id: "s2",
    name: "Crisp Calamari Fritti",
    description: "Tender calamari rings dusted with spiced sea salt, flash-fried to golden perfection, served with saffron aioli and charred lemon halves.",
    price: 19.50,
    category: "starters",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    calories: 450,
    dietary: ["Dairy-Free"]
  },
  {
    id: "s3",
    name: "Truffle Stuffed Mushrooms",
    description: "Wild cremini mushroom caps filled with creamy goat cheese, roasted garlic, micro-greens, and premium black truffle shavings.",
    price: 18.00,
    category: "starters",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    calories: 280,
    dietary: ["Vegetarian", "Gluten-Free"]
  },

  // MAINS
  {
    id: "m1",
    name: "Signature Truffle Filet Mignon",
    description: "8oz center-cut prime beef tenderloin pan-seared in grass-fed butter, rested with rosemary, served on parsnip puree with a rich bone marrow reduction.",
    price: 48.00,
    category: "main",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
    isSpecial: true,
    rating: 5.0,
    calories: 780,
    dietary: ["Gluten-Free"]
  },
  {
    id: "m2",
    name: "Crispy Saffron Salmon",
    description: "Pan-roasted Atlantic salmon filet with crispy skin, resting on saffron-infused wild rice, baby asparagus, and finished with citrus beurre blanc.",
    price: 36.00,
    category: "main",
    image: "https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    calories: 610,
    dietary: ["Gluten-Free"]
  },
  {
    id: "m3",
    name: "Wild Mushroom & Sage Risotto",
    description: "Slow-simmered Arborio rice with a rich vegetable reduction, sautéed chanterelle and porcini mushrooms, finished with fresh sage and 24-month Parmigiano-Reggiano.",
    price: 29.00,
    category: "main",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    calories: 540,
    dietary: ["Vegetarian", "Gluten-Free"]
  },

  // PIZZAS
  {
    id: "p1",
    name: "Margherita D.O.C.",
    description: "San Marzano tomatoes, fresh buffalo mozzarella, aromatic basil leaves, and a generous splash of estate extra virgin olive oil on 48-hour slow-fermented crust.",
    price: 21.00,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    calories: 820,
    dietary: ["Vegetarian"]
  },
  {
    id: "p2",
    name: "Prosciutto & Wild Fig Crust",
    description: "Crispy hearth-baked dough topped with sweet black mission fig jam, creamy gorgonzola, prosciutto di Parma, and topped with fresh organic arugula.",
    price: 26.00,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1541742425281-c1d3fc8abb96?auto=format&fit=crop&q=80&w=600",
    isSpecial: true,
    rating: 4.9,
    calories: 950
  },

  // BURGERS
  {
    id: "b1",
    name: "Taste Haven Wagyu Burger",
    description: "Flame-grilled A5 American Wagyu beef patty on a toasted buttered brioche bun, double-creamed brie cheese, crispy caramelized shallots, and smoked garlic aioli.",
    price: 28.00,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
    isSpecial: true,
    rating: 5.0,
    calories: 980
  },
  {
    id: "b2",
    name: "Truffle Portobello Crown",
    description: "Thick grilled Portobello mushroom cap stuffed with provolone, served on an artisanal vegan roll with pickled red onions, avocado mousse, and herb dressing.",
    price: 22.00,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    calories: 640,
    dietary: ["Vegetarian"]
  },

  // DESSERTS
  {
    id: "d1",
    name: "Golden Crème Brûlée",
    description: "Rich Madagascar vanilla bean custard with a perfectly uniform, glass-like caramelized sugar crust, adorned with fresh berries and a touch of edible gold leaf.",
    price: 15.00,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    calories: 420,
    dietary: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: "d2",
    name: "Valrhona Chocolate Lava Dome",
    description: "Decadent Valrhona dark chocolate cake with a molten lava center, paired with house-churned Tahitian vanilla bean gelato and dark cherry compote.",
    price: 16.50,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    calories: 590,
    dietary: ["Vegetarian"]
  },

  // DRINKS
  {
    id: "dr1",
    name: "Signature Gold Elixir",
    description: "A premium celebratory mocktail crafted with fresh passion fruit nectar, sparkling white grape juice, wild elderflower syrup, and swirling gold luster dust.",
    price: 14.00,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600",
    isSpecial: true,
    rating: 4.9,
    calories: 140,
    dietary: ["Vegan", "Gluten-Free"]
  },
  {
    id: "dr2",
    name: "Smoked Rosemary Old Fashioned",
    description: "A rich spirit-forward classic infused with orange bitters, Demerara brown sugar, and applewood smoke, garnished with an active flaming rosemary sprig.",
    price: 18.00,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    calories: 180,
    dietary: ["Vegan", "Gluten-Free"]
  }
];

export const SPECIAL_OFFERS = [
  {
    title: "Midweek Wine & Dine",
    badge: "Limited Time",
    description: "Savor a complimentary premium wine flight paired with any two Chef's Special Mains ordered every Tuesday and Wednesday evening.",
    discount: "Wine Pairing Included",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200",
    code: "HAVENWINE"
  },
  {
    title: "Weekend Luxury Tasting Menu",
    badge: "Exclusive",
    description: "Experience a fully immersive 7-course curated tasting voyage designed by Chef de Cuisine Marcus Sterling, including bespoke dessert pairings.",
    discount: "20% Off Culinary Voyage",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1200",
    code: "CHEFMARCUS"
  }
];

export const GALLERY_ITEMS = [
  { id: "g1", category: "plates", title: "Seared Foie Gras with Blackberry Compote", url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" },
  { id: "g2", category: "chef", title: "Chef Marcus Plating Wagyu Filet", url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1200" },
  { id: "g3", category: "interior", title: "Main Dining Hall with Gold Chandelier Lighting", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" },
  { id: "g4", category: "plates", title: "Handmade Saffron Ravioli in Sage Butter", url: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1200" },
  { id: "g5", category: "interior", title: "Private VIP Vault Lounge Setup", url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200" },
  { id: "g6", category: "chef", title: "Kitchen Pastry Team Finishing Crème Brûlée", url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1200" }
];

export const TESTIMONIALS: Review[] = [
  {
    id: "t1",
    reviewerName: "Amara Sinclair",
    rating: 5,
    text: "Taste Haven exceeded all our expectations. The Truffle Filet Mignon was melted-butter tender, and the golden atmosphere makes you feel suspended in luxury. The staff's attention to detail is remarkable.",
    date: "July 12, 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t2",
    reviewerName: "Lord Julian Vance",
    rating: 5,
    text: "As a frequent traveler who dines at Michelin-starred venues globally, I must say Taste Haven stands shoulder-to-shoulder with the finest. Their Custom Plate designer is an incredible concept that delivered perfection.",
    date: "June 28, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t3",
    reviewerName: "Dr. Evelyn Ross",
    rating: 5,
    text: "The Smoked Rosemary Old Fashioned is an absolute work of art. The smoky mist and the warm ambiance set the perfect mood for our anniversary. The online booking and support are fluid and simple.",
    date: "May 19, 2026",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
  }
];

export const CHEFS_TEAM = [
  {
    name: "Marcus Sterling",
    role: "Executive Head Chef",
    bio: "With over 18 years in culinary arts across London and Tokyo, Chef Marcus fuses classic French foundations with modern East Asian gastronomy techniques.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400",
    signature: "Truffle Filet Mignon"
  },
  {
    name: "Isabella Moretti",
    role: "Master Pastry Chef",
    bio: "Champion of European dessert artistry, Isabella makes pastries that double as physical sculptures, combining deep-rich cocoa with herbal aromatics.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400",
    signature: "Golden Crème Brûlée"
  },
  {
    name: "Kenji Takahashi",
    role: "Chef de Cuisine",
    bio: "Kenji is an ingredient purist, personally sourcing fresh marine caught specimens and heirloom grains from artisanal organic farms daily.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    signature: "Crispy Saffron Salmon"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How do I use the Custom AI Plate Builder?",
    answer: "Our interactive AI Culinary Studio lets you design a dish from scratch! Select your preferred course, primary flavor tone, dietary requirements, and write a text description of your dream plate. Our Gemini AI engine instantly composes a bespoke chef recipe, price, and beverage pairing, and lets you generate high-quality photos and add it directly to your cart.",
    category: "culinary"
  },
  {
    question: "Do you accommodate severe food allergies?",
    answer: "Yes, we prioritize guest safety. When booking a table or placing an order, please explicitly mention your dietary restrictions or allergies. Our kitchens feature separate allergen-isolated preparation desks for gluten-free, nut-free, and vegan requests.",
    category: "culinary"
  },
  {
    question: "What is your reservation cancellation policy?",
    answer: "Standard reservations are free to cancel up to 4 hours before the booked slot. For exclusive event bookings or groups exceeding 10 guests, we require cancellation notice at least 48 hours in advance.",
    category: "reservation"
  },
  {
    question: "Do you offer private event hosting and catering?",
    answer: "We offer complete wedding, corporate gala, and birthday banquets in our Private VIP Vault Room. Use our digital Event Planner in the Reservations section to input your details, and our Luxury Banquet Coordinator (AI assistant) will generate an custom banquet proposal for you.",
    category: "events"
  },
  {
    question: "Can I order signature dishes for home delivery?",
    answer: "Absolutely. Our fully-featured online cart handles local orders within a 12-mile radius. Meals are shipped in state-of-the-art temperature-controlled premium packaging to preserve michelin-star visual plating and hot/cold safety.",
    category: "delivery"
  }
];
