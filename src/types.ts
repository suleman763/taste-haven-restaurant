export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "starters" | "main" | "pizza" | "burgers" | "desserts" | "drinks";
  image: string;
  isSpecial?: boolean;
  rating: number;
  calories?: number;
  dietary?: ("Vegan" | "Vegetarian" | "Gluten-Free" | "Keto" | "Dairy-Free")[];
}

export interface CartItem {
  id: string; // matches menuItem.id or custom id
  menuItem: MenuItem;
  quantity: number;
  isCustom?: boolean;
}

export interface Reservation {
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
}

export interface CustomDishRequest {
  description: string;
  flavor: string;
  course: string;
  dietary: string;
  style: string;
  model: string;
  aspectRatio: string;
  imageSize: string;
}

export interface CustomDishResponse {
  name: string;
  description: string;
  price: number;
  dietaryBadges: string[];
  ingredients: string[];
  chefNotes: string;
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  beveragePairing: string;
  imageUrl?: string;
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  isFeatured?: boolean;
}

export interface ReviewAnalysisResponse {
  sentimentDistribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  keyThemes: string[];
  staffActionPoints: string[];
  draftResponses: {
    reviewerName: string;
    stars: number;
    draftText: string;
  }[];
}

export interface EventPlanRequest {
  eventType: string;
  guests: number;
  dietPreferences: string;
  budgetTier: string;
}

export interface EventPlanResponse {
  packageName: string;
  fourCourseMenu: {
    amuseBouche: string;
    starter: string;
    entree: string;
    dessert: string;
  };
  beverageFlight: string;
  stylingAmbiance: {
    decor: string;
    music: string;
    lighting: string;
  };
  costBreakdown: {
    perGuestCost: number;
    venueFee: number;
    estimatedTotal: number;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "reservation" | "delivery" | "events" | "culinary";
}
