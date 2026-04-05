// ── MENU DATA ──────────────────────────────────────
const MENU_DATA = [
  // BREAKFAST
  { id: 1,  name: "Masala Dosa",       category: "Breakfast",  emoji: "🫓", price: 45,  originalPrice: null, calories: 320, type: "veg",    tags: ["popular","special"], rating: 4.7, desc: "Crispy golden dosa stuffed with spiced potato filling, served with coconut chutney & sambar." },
  { id: 2,  name: "Idli Sambar",       category: "Breakfast",  emoji: "🍚", price: 35,  originalPrice: null, calories: 210, type: "veg",    tags: ["popular"],          rating: 4.5, desc: "Soft steamed rice cakes paired with piping hot lentil sambar and fresh coconut chutney." },
  { id: 3,  name: "Poha",              category: "Breakfast",  emoji: "🍛", price: 30,  originalPrice: null, calories: 250, type: "veg",    tags: [],                   rating: 4.2, desc: "Flattened rice tossed with mustard seeds, curry leaves, onions, peas, and lime." },
  { id: 4,  name: "Upma",             category: "Breakfast",  emoji: "🥣", price: 30,  originalPrice: null, calories: 280, type: "veg",    tags: [],                   rating: 4.0, desc: "Semolina cooked with vegetables, tempered with South Indian spices." },
  { id: 5,  name: "Boiled Egg (2pc)", category: "Breakfast",  emoji: "🥚", price: 20,  originalPrice: null, calories: 140, type: "nonveg", tags: [],                   rating: 4.1, desc: "Farm-fresh eggs, boiled perfectly. Served with a sprinkle of salt and pepper." },
  { id: 6,  name: "Bread Omelette",   category: "Breakfast",  emoji: "🍳", price: 40,  originalPrice: null, calories: 380, type: "nonveg", tags: ["special"],          rating: 4.4, desc: "Fluffy masala omelette served between buttered toast slices." },

  // LUNCH
  { id: 7,  name: "Dal Rice",          category: "Lunch",      emoji: "🍲", price: 60,  originalPrice: null, calories: 480, type: "veg",    tags: ["popular"],          rating: 4.3, desc: "Comforting yellow dal with steamed basmati rice, pickle, and papad." },
  { id: 8,  name: "Veg Thali",         category: "Lunch",      emoji: "🥗", price: 90,  originalPrice: 110,  calories: 650, type: "veg",    tags: ["popular","special"], rating: 4.6, desc: "Complete meal: 2 rotis, rice, dal, sabzi, raita, sweet & pickle." },
  { id: 9,  name: "Chicken Curry Rice",category: "Lunch",      emoji: "🍗", price: 100, originalPrice: null, calories: 580, type: "nonveg", tags: ["popular"],          rating: 4.7, desc: "Slow-cooked chicken in aromatic spice gravy served with steamed rice." },
  { id: 10, name: "Paneer Butter Masala",category:"Lunch",     emoji: "🧀", price: 85,  originalPrice: null, calories: 520, type: "veg",    tags: ["popular","special"], rating: 4.8, desc: "Rich tomato-cream sauce with soft cottage cheese cubes. Served with naan." },
  { id: 11, name: "Fish Curry Rice",   category: "Lunch",      emoji: "🐟", price: 110, originalPrice: null, calories: 490, type: "nonveg", tags: [],                   rating: 4.4, desc: "Fresh fish in tangy coastal-style curry served with steamed rice and pickle." },
  { id: 12, name: "Rajma Chawal",      category: "Lunch",      emoji: "🫘", price: 70,  originalPrice: null, calories: 510, type: "veg",    tags: [],                   rating: 4.5, desc: "Classic red kidney bean curry over fluffy long-grain rice." },
  { id: 13, name: "Egg Curry Rice",    category: "Lunch",      emoji: "🥘", price: 75,  originalPrice: null, calories: 440, type: "nonveg", tags: [],                   rating: 4.2, desc: "Hard-boiled eggs simmered in a spicy onion-tomato masala gravy." },

  // SNACKS
  { id: 14, name: "Samosa (2pc)",      category: "Snacks",     emoji: "🥟", price: 20,  originalPrice: null, calories: 250, type: "veg",    tags: ["popular"],          rating: 4.6, desc: "Crispy fried pastry pockets stuffed with spiced potatoes & peas. Served with mint chutney." },
  { id: 15, name: "Veg Puff",          category: "Snacks",     emoji: "🥐", price: 18,  originalPrice: null, calories: 220, type: "veg",    tags: [],                   rating: 4.2, desc: "Flaky pastry filled with spiced mixed vegetables." },
  { id: 16, name: "Chicken Puff",      category: "Snacks",     emoji: "🥐", price: 25,  originalPrice: null, calories: 280, type: "nonveg", tags: [],                   rating: 4.3, desc: "Buttery puff pastry stuffed with seasoned chicken keema." },
  { id: 17, name: "Pani Puri",         category: "Snacks",     emoji: "🫙", price: 30,  originalPrice: null, calories: 180, type: "veg",    tags: ["popular","special"], rating: 4.9, desc: "Hollow puri shells filled with spiced water, potatoes, and tamarind chutney. 6 pieces." },
  { id: 18, name: "Bhel Puri",         category: "Snacks",     emoji: "🥣", price: 25,  originalPrice: null, calories: 200, type: "veg",    tags: [],                   rating: 4.4, desc: "Puffed rice tossed with chutneys, onions, tomatoes, and sev." },
  { id: 19, name: "Pakora Platter",    category: "Snacks",     emoji: "🍟", price: 50,  originalPrice: 65,   calories: 400, type: "veg",    tags: ["special"],          rating: 4.5, desc: "Assorted pakoras: onion, spinach, paneer — served with green chutney." },

  // BEVERAGES
  { id: 20, name: "Masala Chai",       category: "Beverages",  emoji: "☕", price: 15,  originalPrice: null, calories: 90,  type: "veg",    tags: ["popular"],          rating: 4.8, desc: "Freshly brewed spiced milk tea with ginger, cardamom, and tulsi." },
  { id: 21, name: "Filter Coffee",     category: "Beverages",  emoji: "☕", price: 20,  originalPrice: null, calories: 80,  type: "veg",    tags: [],                   rating: 4.7, desc: "South Indian style decoction coffee with frothed milk." },
  { id: 22, name: "Lassi (Sweet)",     category: "Beverages",  emoji: "🥛", price: 35,  originalPrice: null, calories: 180, type: "veg",    tags: ["popular"],          rating: 4.6, desc: "Thick, creamy yogurt-based drink blended with sugar and cardamom." },
  { id: 23, name: "Fresh Lime Soda",   category: "Beverages",  emoji: "🍋", price: 25,  originalPrice: null, calories: 60,  type: "veg",    tags: [],                   rating: 4.5, desc: "Freshly squeezed lime with chilled soda. Choose sweet, salty, or mixed." },
  { id: 24, name: "Mango Shake",       category: "Beverages",  emoji: "🥭", price: 50,  originalPrice: null, calories: 280, type: "veg",    tags: ["special"],          rating: 4.9, desc: "Thick Alphonso mango blended with chilled milk and a touch of sugar." },
  { id: 25, name: "Butter Milk",       category: "Beverages",  emoji: "🫗", price: 20,  originalPrice: null, calories: 75,  type: "veg",    tags: [],                   rating: 4.3, desc: "Chilled spiced buttermilk with curry leaves, ginger, and coriander." },

  // DESSERTS
  { id: 26, name: "Gulab Jamun",       category: "Desserts",   emoji: "🍮", price: 30,  originalPrice: null, calories: 310, type: "veg",    tags: ["popular"],          rating: 4.7, desc: "Soft milk-solid dumplings soaked in rose-scented sugar syrup. 2 pieces." },
  { id: 27, name: "Rasgulla",          category: "Desserts",   emoji: "⚪", price: 30,  originalPrice: null, calories: 280, type: "veg",    tags: [],                   rating: 4.6, desc: "Spongy chenna balls soaked in light sugar syrup. Served chilled." },
  { id: 28, name: "Kheer",             category: "Desserts",   emoji: "🥣", price: 40,  originalPrice: null, calories: 320, type: "veg",    tags: ["special"],          rating: 4.5, desc: "Creamy rice pudding cooked with milk, cardamom, saffron, and dry fruits." },
  { id: 29, name: "Ice Cream (2 scoops)", category: "Desserts",emoji: "🍨", price: 45,  originalPrice: null, calories: 280, type: "veg",    tags: [],                   rating: 4.4, desc: "Choice of vanilla, chocolate, or strawberry. Topped with a wafer stick." },
];

// ── SPECIALS (today's deals) ─────────────────────
// IDs from MENU_DATA that are tagged as 'special'
const DAILY_SPECIALS_IDS = MENU_DATA
  .filter(item => item.tags.includes('special'))
  .map(item => item.id);

// ── CATEGORIES ───────────────────────────────────
const CATEGORIES = [
  { name: "Breakfast", emoji: "🌅" },
  { name: "Lunch",     emoji: "🍽️" },
  { name: "Snacks",    emoji: "🍟" },
  { name: "Beverages", emoji: "🥤" },
  { name: "Desserts",  emoji: "🍮" },
];

// ── HELPERS ──────────────────────────────────────
function getMenuItems()    { return MENU_DATA; }
function getSpecials()     { return MENU_DATA.filter(i => i.tags.includes('special')); }
function getItemById(id)   { return MENU_DATA.find(i => i.id === id); }
function getPopular()      { return MENU_DATA.filter(i => i.tags.includes('popular')).slice(0, 6); }
function getByCategory(cat){ return MENU_DATA.filter(i => i.category === cat); }
