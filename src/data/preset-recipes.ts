export interface PresetIngredient {
  name: {
    en: string;
    fr: string;
  };
  amount: number;
  unit: string;
}

export interface PresetRecipe {
  id: string;
  name: {
    en: string;
    fr: string;
  };
  servings: number;
  pan?: {
    shape: "round" | "square" | "rect";
    d1: number;
    d2?: number;
    unit: "cm" | "in";
  };
  ingredients: PresetIngredient[];
}

export const PRESET_RECIPES: PresetRecipe[] = [
  {
    id: "pate-sucree",
    name: {
      en: "Sweet Tart Dough (Pâte Sucrée) — 24cm",
      fr: "Pâte Sucrée Classique — 24 cm",
    },
    servings: 8,
    pan: { shape: "round", d1: 24, unit: "cm" },
    ingredients: [
      { name: { en: "All-purpose flour", fr: "Farine T55" }, amount: 250, unit: "g" },
      { name: { en: "Unsalted butter (soft)", fr: "Beurre doux mou" }, amount: 125, unit: "g" },
      { name: { en: "Powdered sugar", fr: "Sucre glace" }, amount: 90, unit: "g" },
      { name: { en: "Almond flour", fr: "Poudre d'amandes" }, amount: 30, unit: "g" },
      { name: { en: "Egg", fr: "Œuf" }, amount: 1, unit: "pcs" },
      { name: { en: "Salt", fr: "Sel fin" }, amount: 2, unit: "g" },
    ],
  },
  {
    id: "apple-tart",
    name: {
      en: "Classic Apple Tart — 24cm",
      fr: "Tarte aux Pommes Classique — 24 cm",
    },
    servings: 8,
    pan: { shape: "round", d1: 24, unit: "cm" },
    ingredients: [
      { name: { en: "Shortcrust pastry", fr: "Pâte brisée" }, amount: 250, unit: "g" },
      { name: { en: "Apples", fr: "Pommes" }, amount: 600, unit: "g" },
      { name: { en: "Sugar", fr: "Sucre" }, amount: 50, unit: "g" },
      { name: { en: "Unsalted butter", fr: "Beurre doux" }, amount: 30, unit: "g" },
    ],
  },
  {
    id: "quiche-lorraine",
    name: {
      en: "Quiche Lorraine — 24cm",
      fr: "Quiche Lorraine — 24 cm",
    },
    servings: 6,
    pan: { shape: "round", d1: 24, unit: "cm" },
    ingredients: [
      { name: { en: "Savory shortcrust pastry", fr: "Pâte brisée" }, amount: 250, unit: "g" },
      { name: { en: "Smoked bacon lardons", fr: "Lardons fumés" }, amount: 200, unit: "g" },
      { name: { en: "Eggs", fr: "Œufs" }, amount: 3, unit: "pcs" },
      { name: { en: "Heavy cream", fr: "Crème fraîche liquide" }, amount: 200, unit: "ml" },
      { name: { en: "Whole milk", fr: "Lait entier" }, amount: 100, unit: "ml" },
    ],
  },
];
