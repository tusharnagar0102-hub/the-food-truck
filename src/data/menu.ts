import {
  Sandwich,
  Croissant,
  Wheat,
  Popcorn,
  CookingPot,
  Timer,
  UtensilsCrossed,
  Flame,
  Soup,
  CupSoda,
  type LucideIcon,
} from "lucide-react";

export type MenuOption = { label: string; price: number };

export type MenuItem = {
  name: string;
  price?: number;
  options?: MenuOption[];
  tag?: "Bestseller" | "Must Try";
};

export type MenuCategory = {
  id: string;
  name: string;
  short: string;
  blurb: string;
  icon: LucideIcon;
  items: MenuItem[];
};

export const PHONE_DISPLAY = "+91 82097 14176";
export const PHONE_TEL = "tel:+918209714176";
export const WHATSAPP_NUMBER = "918209714176";
export const INSTAGRAM_URL = "https://instagram.com/TheFoodTruckKota";
export const MAPS_QUERY = encodeURIComponent(
  "The Food Truck, 88 A, Samudayik Bhawan Road, near Medi Center, R.K. Puram Sector A, Kota, Rajasthan 324005"
);
export const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
export const MAPS_DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export const categories: MenuCategory[] = [
  {
    id: "burgers",
    name: "Burgers",
    short: "Burgers",
    blurb: "Grilled, loaded and stacked — the truck's greatest hits.",
    icon: Sandwich,
    items: [
      { name: "Veggie Burger", price: 70 },
      { name: "Cheesy Burger", price: 90, tag: "Bestseller" },
      { name: "Crunchy Paneer Burger", price: 100 },
      { name: "Tandoori Burger", price: 120 },
      { name: "Tandoori Cheese", price: 120 },
      { name: "Double Aloo Tikki Burger", price: 130 },
      { name: "Extra Special Big Bite", price: 150, tag: "Must Try" },
    ],
  },
  {
    id: "patties",
    name: "Patties / Puffs",
    short: "Patties",
    blurb: "Flaky, crisp and stuffed — straight off the tawa.",
    icon: Croissant,
    items: [
      { name: "Plain Patties", price: 30 },
      { name: "Masala Patties", price: 40 },
      { name: "Paneer Patties", price: 60 },
      { name: "Cheesy Patties", price: 70, tag: "Bestseller" },
      { name: "Tandoori Patties", price: 70 },
      { name: "Tandoori Cheese Patties", price: 100 },
      { name: "Extra Special Patties", price: 130, tag: "Must Try" },
    ],
  },
  {
    id: "breads-sandwiches",
    name: "Grilled Breads & Sandwiches",
    short: "Sandwiches",
    blurb: "Buttered, grilled and pressed with generous fillings.",
    icon: Wheat,
    items: [
      { name: "Aloo Masala Sandwich", price: 70 },
      { name: "Veg Sandwich", price: 80 },
      { name: "Aloo Cheese Sandwich", price: 90 },
      { name: "Cheesy Sandwich", price: 100 },
      { name: "Paneer Sandwich", price: 110 },
      { name: "Tandoori Sandwich", price: 110 },
      { name: "Club Sandwich", price: 120 },
      { name: "Tandoori Cheese Sandwich", price: 130 },
      { name: "Club Cheese Sandwich", price: 160, tag: "Must Try" },
      { name: "Extra Special Bread", price: 170 },
    ],
  },
  {
    id: "snacks",
    name: "Starters & Snacks",
    short: "Snacks",
    blurb: "Crispy, crunchy, cheese-dusted bites for the wait.",
    icon: Popcorn,
    items: [
      { name: "Nachos", price: 70 },
      { name: "Spring Roll", price: 80 },
      { name: "Crispy Corn", price: 90 },
      { name: "Classic Salted Fries", price: 110 },
      { name: "Peri Peri Fries", price: 140, tag: "Bestseller" },
      { name: "Potato Cheese Shots", price: 130 },
      { name: "Masala Fries", price: 150 },
      { name: "Hara Bhara Kabab", price: 150 },
      { name: "Veg Nuggets Cheese Ball", price: 150 },
    ],
  },
  {
    id: "momos",
    name: "Momos",
    short: "Momos",
    blurb: "Steamed or fried, always served piping hot.",
    icon: CookingPot,
    items: [
      {
        name: "Veg Momos",
        options: [
          { label: "Steam", price: 50 },
          { label: "Fried", price: 90 },
        ],
        tag: "Bestseller",
      },
      {
        name: "Paneer Momos",
        options: [
          { label: "Steam", price: 60 },
          { label: "Fried", price: 110 },
        ],
        tag: "Must Try",
      },
    ],
  },
  {
    id: "maggi",
    name: "2 Min. Noodles (Maggi)",
    short: "Maggi",
    blurb: "The midnight legend — twisted, buttered and cheesed.",
    icon: Timer,
    items: [
      { name: "Plain Maggi", price: 60 },
      { name: "Butter Maggi", price: 70 },
      { name: "Veggie Maggi", price: 80 },
      { name: "Garlic Maggi", price: 80 },
      { name: "Cheese Maggi", price: 90 },
      { name: "Paneer Maggi", price: 90 },
      { name: "Tandoori Maggi", price: 100, tag: "Bestseller" },
      { name: "Cheesy Maggi", price: 120 },
      { name: "Veg Fried Maggi", price: 120 },
      { name: "Tandoori Cheese Maggi", price: 140, tag: "Must Try" },
    ],
  },
  {
    id: "chinese",
    name: "Noodles & Chinese",
    short: "Chinese",
    blurb: "Wok-tossed, saucy and unapologetically indo-chinese.",
    icon: UtensilsCrossed,
    items: [
      { name: "Hakka Noodles", price: 60 },
      { name: "Veg Chowmein", price: 60 },
      { name: "Paneer Chowmein", price: 80 },
      {
        name: "Chilli Potato",
        options: [
          { label: "Half", price: 70 },
          { label: "Full", price: 120 },
        ],
      },
      {
        name: "Honey Chilli Potato",
        options: [
          { label: "Half", price: 80 },
          { label: "Full", price: 130 },
        ],
        tag: "Bestseller",
      },
      {
        name: "Chilli Paneer",
        options: [
          { label: "Half", price: 90 },
          { label: "Full", price: 170 },
        ],
      },
    ],
  },
  {
    id: "kulche",
    name: "Kulche & Indian",
    short: "Kulche",
    blurb: "From the tawa and the grill — desi soul food.",
    icon: Flame,
    items: [
      {
        name: "Chole Kulche",
        options: [
          { label: "Tawa", price: 90 },
          { label: "Grill", price: 100 },
        ],
        tag: "Bestseller",
      },
      {
        name: "Paneer Kulche",
        options: [
          { label: "Tawa", price: 100 },
          { label: "Grill", price: 110 },
        ],
      },
    ],
  },
  {
    id: "rice",
    name: "Chawal Mehak (Rice)",
    short: "Rice",
    blurb: "Fragrant rice bowls, fried and biryani-fied.",
    icon: Soup,
    items: [
      { name: "Jeera Rice", price: 60 },
      { name: "Veg Fried Rice", price: 70 },
      { name: "Shezwan Fried Rice", price: 80 },
      { name: "Paneer Fried Rice", price: 90 },
      { name: "Veg Biryani", price: 120, tag: "Must Try" },
    ],
  },
  {
    id: "beverages",
    name: "Beverages",
    short: "Sips",
    blurb: "Shakes, chai and everything in between.",
    icon: CupSoda,
    items: [
      { name: "Chai", price: 15 },
      { name: "Hot Coffee", price: 30 },
      { name: "Lassi", price: 40 },
      { name: "Cold Coffee", price: 60, tag: "Bestseller" },
      { name: "Chocolate Shake", price: 80 },
      { name: "Oreo Shake", price: 90 },
      { name: "KitKat Shake", price: 90 },
    ],
  },
];

export const TOTAL_ITEMS = categories.reduce((n, c) => n + c.items.length, 0);
