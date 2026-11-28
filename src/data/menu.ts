export type SpiceLevel = "Mild" | "Medium" | "Choplife Hot 🔥";

export type MenuCategory =
  | "All"
  | "Local Classics"
  | "Pepper Soup"
  | "Grills & Small Chops"
  | "Drinks & Palm Wine";

export interface MenuItem {
  id: string;
  name: string;
  yorubaTag?: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "All">;
  image: string;
  featured?: boolean;
  customizableSpice?: boolean;
  prepTime: string;
}

export const RESTAURANT_INFO = {
  name: "Choplife Villa",
  tagline: "Where Yoruba Heritage Meets Modern Lounge Luxury",
  address: "48HM+JJC, Safari Street, Onikolobo, Abeokuta 111102, Ogun State",
  phoneDisplay: "0803 315 8410",
  whatsappNumber: "2348033158410",
  rating: 4.1,
  reviewCount: 12,
  hours: "Daily: 11:00 AM – 11:30 PM",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Safari+Street,+Onikolobo,+Abeokuta+111102,+Ogun+State&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Choplife+Villa+Safari+Street+Onikolobo+Abeokuta",
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "ofada-special",
    name: "Royal Abeokuta Ofada & Ayamase",
    yorubaTag: "Ìrẹsì Ọ̀fàdà",
    description:
      "Locally harvested aromatic Ofada rice served in Uma leaves with rich bleached-palm-oil designer stew, assorted meats, boiled egg, and sweet fried dodo.",
    price: 4500,
    category: "Local Classics",
    image:
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
    featured: true,
    customizableSpice: true,
    prepTime: "15 mins",
  },
  {
    id: "catfish-peppersoup",
    name: "Point & Kill Catfish Pepper Soup",
    yorubaTag: "Ọbẹ̀ Ẹja Àrọ̀",
    description:
      "Fresh live-selected catfish simmered in fragrant calabash nutmeg, uda, and scent-leaf broth. Choose your exact heat level so every spoonful hits right.",
    price: 6500,
    category: "Pepper Soup",
    image:
      "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=900&q=80",
    featured: true,
    customizableSpice: true,
    prepTime: "20 mins",
  },
  {
    id: "amala-abula",
    name: "Hot Amala & Abula Royale",
    yorubaTag: "Àmàlà pẹ̀lú Gbẹ̀gìrì & Ewédú",
    description:
      "Silky yam-flour amala paired with velvety gbegiri, fresh ewedu, and slow-braised buka stew loaded with tender goat meat and pomo.",
    price: 4000,
    category: "Local Classics",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    customizableSpice: true,
    prepTime: "12 mins",
  },
  {
    id: "goat-peppersoup",
    name: "Assorted Goat Meat Pepper Soup",
    yorubaTag: "Ọbẹ̀ Ẹran Ewúrẹ́",
    description:
      "Slow-cooked cuts of tender goat meat infused with traditional Yoruba spices and fresh basil leaves—ideal for evening relaxation.",
    price: 5000,
    category: "Pepper Soup",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=900&q=80",
    customizableSpice: true,
    prepTime: "15 mins",
  },
  {
    id: "asun-platter",
    name: "Smoky Peppered Asun Platter",
    yorubaTag: "Àsùn Olóòórùn",
    description:
      "Charcoal-roasted bite-sized goat meat tossed in caramelized onions, sweet bell peppers, and scotch bonnet glaze.",
    price: 5500,
    category: "Grills & Small Chops",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    featured: true,
    customizableSpice: true,
    prepTime: "18 mins",
  },
  {
    id: "grilled-croaker",
    name: "Flame-Grilled Croaker & Yam Chips",
    yorubaTag: "Ẹja Yíyan",
    description:
      "Whole marinated croaker fish char-grilled to crispy perfection, served with golden yam fries, plantain, and tangy pepper sauce.",
    price: 7500,
    category: "Grills & Small Chops",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
    customizableSpice: true,
    prepTime: "25 mins",
  },
  {
    id: "fresh-palmwine",
    name: "Chilled Abeokuta Fresh Palm Wine",
    yorubaTag: "Ẹmu Funfun",
    description:
      "Sweet, naturally tapped morning palm wine served ice-cold in a traditional calabash carafe.",
    price: 2500,
    category: "Drinks & Palm Wine",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    prepTime: "5 mins",
  },
  {
    id: "hibiscus-zobo",
    name: "Spiced Pineapple & Clove Zobo",
    yorubaTag: "Zobo Àrà",
    description:
      "Chilled hibiscus flower infusion brewed with fresh pineapple juice, ginger root, cloves, and mint leaves.",
    price: 1800,
    category: "Drinks & Palm Wine",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    prepTime: "5 mins",
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 1,
    author: "Kolawole M. Oreoluwa",
    badge: "Local Guide · 190 reviews",
    rating: 5,
    quote:
      "Choplife Villa is a place where you can experience in totality the Yoruba cultural values in an entertainment way in the modern day.",
  },
  {
    id: 2,
    author: "B. Owen",
    badge: "Verified Diner",
    rating: 5,
    quote:
      "Cool place to relax. Their catfish pepper soup is on point and the atmosphere makes you want to stay all evening.",
  },
  {
    id: 3,
    author: "Idowu Mautin",
    badge: "Verified Diner",
    rating: 4,
    quote:
      "I love the atmosphere and their service is 100%. Great spot in Onikolobo to unwind with friends.",
  },
];