export type Tab = "dashboard" | "inventory" | "analytics";

export type Category =
  | "All"
  | "Cleansers"
  | "Toners and Mist"
  | "Essence and Serums"
  | "Moisturisers"
  | "Suncare"
  | "Masks";

export interface InventoryItem {
  name: string;
  brand: string;
  category: Exclude<Category, "All">;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  image?: string;
}

export interface ProfitRecord {
  name: string;
  brand: string;
  category: string;
  quantitySold: number;
  costPrice: number;
  sellingPrice: number;
  profit: number;
  date: string;
}

export const categories: Category[] = [
  "All",
  "Cleansers",
  "Toners and Mist",
  "Essence and Serums",
  "Moisturisers",
  "Suncare",
  "Masks",
];