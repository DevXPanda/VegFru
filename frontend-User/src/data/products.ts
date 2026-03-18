export const storeTypes = ["All", "Fruits", "Vegetables"];

export const categories: Record<string, string[]> = {
  Fruits: ["All", "Tropical", "Berries", "Citrus", "Seasonal", "Daily"],
  Vegetables: ["All", "Leafy", "Root", "Exotic", "Daily", "Pods"],
};

export const products = [
  // Fruits
  {
    id: 1, name: "Alphonso Mango", price: 799, originalPrice: 999,
    store: "Fruits", category: "Tropical", emoji: "🥭",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078",
    rating: 4.9, reviews: 234, badge: "Best Seller", badgeColor: "bg-orange-500",
  },
  {
    id: 2, name: "Organic Strawberry", price: 249, originalPrice: 349,
    store: "Fruits", category: "Berries", emoji: "🍓",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
    rating: 4.8, reviews: 189, badge: "Organic", badgeColor: "bg-green-500",
  },
  {
    id: 3, name: "Valencia Orange", price: 159, originalPrice: 199,
    store: "Fruits", category: "Citrus", emoji: "🍊",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e",
    rating: 4.7, reviews: 156, badge: "Fresh", badgeColor: "bg-yellow-500",
  },
  {
    id: 4, name: "Dragon Fruit", price: 189, originalPrice: 249,
    store: "Fruits", category: "Tropical", emoji: "🐉",
    image: "https://images.unsplash.com/photo-1527325678964-54921661f888",
    rating: 4.9, reviews: 98, badge: "Premium", badgeColor: "bg-pink-500",
  },
  {
    id: 5, name: "Wild Blueberry", price: 349, originalPrice: 449,
    store: "Fruits", category: "Berries", emoji: "🫐",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e",
    rating: 4.8, reviews: 212, badge: "Superfood", badgeColor: "bg-indigo-500",
  },
  {
    id: 6, name: "Kiwi Gold", price: 119, originalPrice: 149,
    store: "Fruits", category: "Seasonal", emoji: "🥝",
    image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71",
    rating: 4.6, reviews: 145, badge: "New", badgeColor: "bg-emerald-500",
  },
  {
    id: 7, name: "Pink Grapefruit", price: 129, originalPrice: 169,
    store: "Fruits", category: "Citrus", emoji: "🍈",
    image: "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11",
    rating: 4.5, reviews: 87, badge: "Vitamin C", badgeColor: "bg-rose-500",
  },
  {
    id: 8, name: "Passion Fruit", price: 199, originalPrice: 259,
    store: "Fruits", category: "Tropical", emoji: "💛",
    image: "https://images.unsplash.com/photo-1604495772376-9657f0035eb5",
    rating: 4.7, reviews: 132, badge: "Exotic", badgeColor: "bg-purple-500",
  },
  {
    id: 17, name: "Red Apple", price: 180, originalPrice: 220,
    store: "Fruits", category: "Daily", emoji: "🍎",
    image: "https://images.unsplash.com/photo-1560707303-4e980ce876ad",
    rating: 4.8, reviews: 450, badge: "Daily Need", badgeColor: "bg-red-600",
  },
  {
    id: 18, name: "Green Grapes", price: 120, originalPrice: 150,
    store: "Fruits", category: "Seasonal", emoji: "🍇",
    image: "https://images.unsplash.com/photo-1725195398648-f3454b552b20?q=80&w=1106&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.7, reviews: 310, badge: "Sweet", badgeColor: "bg-green-400",
  },
  {
    id: 19, name: "Pineapple", price: 90, originalPrice: 120,
    store: "Fruits", category: "Tropical", emoji: "🍍",
    image: "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.6, reviews: 180, badge: "Juicy", badgeColor: "bg-yellow-600",
  },
  {
    id: 20, name: "Watermelon", price: 40, originalPrice: 60,
    store: "Fruits", category: "Seasonal", emoji: "🍉",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.9, reviews: 520, badge: "Bestseller", badgeColor: "bg-green-700",
  },
  {
    id: 21, name: "Pomegranate", price: 210, originalPrice: 280,
    store: "Fruits", category: "Daily", emoji: "🍎",
    image: "https://images.unsplash.com/photo-1597854710119-dbb43d562f78?q=80&w=1097&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.7, reviews: 140, badge: "Healthy", badgeColor: "bg-red-500",
  },
  {
    id: 22, name: "Custard Apple", price: 150, originalPrice: 200,
    store: "Fruits", category: "Seasonal", emoji: "🍈",
    image: "https://images.unsplash.com/photo-1601275868399-45bec4f4cd9d",
    rating: 4.5, reviews: 95, badge: "Limited", badgeColor: "bg-green-600",
  },
  {
    id: 23, name: "Guava", price: 80, originalPrice: 110,
    store: "Fruits", category: "Daily", emoji: "🍏",
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.6, reviews: 160, badge: "Fresh", badgeColor: "bg-green-500",
  },
  {
    id: 24, name: "Papaya", price: 60, originalPrice: 85,
    store: "Fruits", category: "Tropical", emoji: "🍑",
    image: "https://images.unsplash.com/photo-1552427085-45d07c9e950d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.4, reviews: 120, badge: "Digestive", badgeColor: "bg-orange-400",
  },

  // Vegetables
  {
    id: 9, name: "Fresh Broccoli", price: 89, originalPrice: 119,
    store: "Vegetables", category: "Daily", emoji: "🥦",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
    rating: 4.7, reviews: 198, badge: "Popular", badgeColor: "bg-green-600",
  },
  {
    id: 10, name: "Baby Spinach", price: 49, originalPrice: 69,
    store: "Vegetables", category: "Leafy", emoji: "🥬",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb",
    rating: 4.8, reviews: 174, badge: "Iron Rich", badgeColor: "bg-green-700",
  },
  {
    id: 11, name: "Organic Carrot", price: 59, originalPrice: 79,
    store: "Vegetables", category: "Root", emoji: "🥕",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37",
    rating: 4.6, reviews: 221, badge: "Organic", badgeColor: "bg-orange-500",
  },
  {
    id: 12, name: "Red Bell Pepper", price: 129, originalPrice: 169,
    store: "Vegetables", category: "Daily", emoji: "🌶️",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83",
    rating: 4.5, reviews: 132, badge: "Fresh", badgeColor: "bg-red-500",
  },
  {
    id: 13, name: "Purple Eggplant", price: 49, originalPrice: 69,
    store: "Vegetables", category: "Daily", emoji: "🍆",
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25",
    rating: 4.4, reviews: 89, badge: "Seasonal", badgeColor: "bg-purple-600",
  },
  {
    id: 14, name: "Sweet Potato", price: 79, originalPrice: 109,
    store: "Vegetables", category: "Root", emoji: "🍠",
    image: "https://images.unsplash.com/photo-1590165482129-1b8b27698780",
    rating: 4.7, reviews: 156, badge: "Superfood", badgeColor: "bg-amber-600",
  },
  {
    id: 15, name: "Artichoke", price: 159, originalPrice: 199,
    store: "Vegetables", category: "Exotic", emoji: "🌿",
    image: "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7",
    rating: 4.5, reviews: 67, badge: "Exotic", badgeColor: "bg-teal-600",
  },
  {
    id: 16, name: "Kale Bunch", price: 69, originalPrice: 89,
    store: "Vegetables", category: "Leafy", emoji: "🥗",
    image: "https://images.unsplash.com/photo-1524179091875-bf99a9a6af57",
    rating: 4.6, reviews: 143, badge: "Health+", badgeColor: "bg-lime-600",
  },
  {
    id: 25, name: "Cauliflower", price: 40, originalPrice: 60,
    store: "Vegetables", category: "Daily", emoji: "🥦",
    image: "https://images.unsplash.com/photo-1584615467033-75627d04dffe?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D3",
    rating: 4.6, reviews: 290, badge: "Fresh", badgeColor: "bg-gray-100 text-gray-800",
  },
  {
    id: 26, name: "Green Peas", price: 120, originalPrice: 160,
    store: "Vegetables", category: "Pods", emoji: "🍈",
    image: "https://images.unsplash.com/photo-1592394533824-9440e5d68530",
    rating: 4.7, reviews: 210, badge: "Seasonal", badgeColor: "bg-green-400",
  },
  {
    id: 27, name: "Fresh Tomato", price: 30, originalPrice: 50,
    store: "Vegetables", category: "Daily", emoji: "🍅",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea",
    rating: 4.8, reviews: 680, badge: "Bestseller", badgeColor: "bg-red-600",
  },
  {
    id: 28, name: "Potato", price: 35, originalPrice: 45,
    store: "Vegetables", category: "Root", emoji: "🥔",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655",
    rating: 4.9, reviews: 850, badge: "Staple", badgeColor: "bg-yellow-700",
  },
  {
    id: 29, name: "Red Onion", price: 40, originalPrice: 60,
    store: "Vegetables", category: "Root", emoji: "🧅",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb",
    rating: 4.8, reviews: 720, badge: "Kitchen Essential", badgeColor: "bg-purple-500",
  },
  {
    id: 30, name: "Garlic", price: 300, originalPrice: 400,
    store: "Vegetables", category: "Root", emoji: "🧄",
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383",
    rating: 4.7, reviews: 190, badge: "Premium", badgeColor: "bg-white text-gray-900 border",
  },
  {
    id: 31, name: "Ginger", price: 150, originalPrice: 200,
    store: "Vegetables", category: "Root", emoji: "🍠",
    image: "https://images.unsplash.com/photo-1615484478243-c94e896edbae?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.6, reviews: 150, badge: "Root", badgeColor: "bg-orange-700",
  },
  {
    id: 32, name: "Lady Finger (Okra)", price: 60, originalPrice: 80,
    store: "Vegetables", category: "Pods", emoji: "🍢",
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6",
    rating: 4.5, reviews: 230, badge: "Fresh", badgeColor: "bg-green-500",
  },
];
