import { Product } from "@/types/Product";

export const products: Product[] = [
  {
    id: 1,
    name: "Sculpted Clay Vase",
    category: "Ceramics",
    price: 84,
    description: "Handcrafted ceramic vase with a timeless sculptural design.",
    image:
      "https://images.unsplash.com/photo-1612196808214-b7e239e5d53b?auto=format&fit=crop&w=900&q=80",
    sellerId: 1,
  },
  {
    id: 2,
    name: "Handwoven Linen Throw",
    category: "Textiles",
    price: 112,
    description: "Soft linen throw woven by skilled artisans.",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80",
    sellerId: 2,
  },
  {
    id: 3,
    name: "Oak Serving Board",
    category: "Woodwork",
    price: 68,
    description: "Solid oak serving board finished with natural oils.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    sellerId: 3,
  },
  {
    id: 4,
    name: "Stoneware Mug",
    category: "Ceramics",
    price: 36,
    description: "Minimal handcrafted mug for everyday use.",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80",
    sellerId: 1,
  },
];