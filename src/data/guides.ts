export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideContent {
  title: string;
  description: string;
  readingTime: string;
  category: string;
  sections: GuideSection[];
  ctaText: string;
}

export interface Guide {
  slug: string;
  publishedAt: string;
  ctaPath: "/pan-converter" | "/recipe-scaler" | "/measurement-converter";
  en: GuideContent;
  fr: GuideContent;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-convert-baking-pan-sizes",
    publishedAt: "2026-12-01",
    ctaPath: "/pan-converter",
    en: {
      title: "How to Convert Baking Pan Sizes Without Ruining Your Cake",
      description:
        "Learn the exact area formula for converting round, square, and rectangular baking pans, plus how to adjust baking time and oven temperature.",
      readingTime: "4 min read",
      category: "Baking Basics",
      ctaText: "Try the Free Baking Pan Converter →",
      sections: [
        {
          heading: "Why Pan Area Matters More Than Diameter",
          paragraphs: [
            "A common mistake in home baking is assuming that moving from a 20 cm (8-inch) round pan to a 24 cm (9.5-inch) pan only requires 20% more batter. In reality, pan capacity scales with surface area, not diameter.",
            "For a round pan, area is calculated as π × radius². A 20 cm pan has an area of 314 cm², while a 24 cm pan has an area of 452 cm² — that is 44% more batter needed to keep the exact same cake height.",
          ],
        },
        {
          heading: "Quick Conversion Multipliers for Common Pans",
          paragraphs: [
            "When both pans have similar wall heights, divide the target pan area by the original pan area to get your recipe multiplier:",
          ],
          bullets: [
            "20 cm round → 24 cm round: multiply ingredients by 1.44x",
            "24 cm round → 20 cm round: multiply ingredients by 0.69x",
            "8-inch round → 9-inch round: multiply ingredients by 1.27x",
            "8x8-inch square → 9x13-inch rectangular: multiply ingredients by 1.83x",
          ],
        },
        {
          heading: "Adjusting Baking Time and Oven Temperature",
          paragraphs: [
            "If you scale the batter proportionally so the depth stays the same, keep the oven temperature identical. However, larger cakes take slightly longer for heat to reach the center, while smaller or thinner cakes bake faster.",
            "Always fill your pan no more than two-thirds full, and start checking with a skewer 5 to 10 minutes earlier when using a smaller or shallower tin.",
          ],
        },
      ],
    },
    fr: {
      title: "Comment Convertir la Taille d'un Moule de Pâtisserie Sans Rater son Gâteau",
      description:
        "Découvrez la formule exacte pour adapter vos recettes d'un moule rond, carré ou rectangulaire à un autre, ainsi que les réglages de cuisson.",
      readingTime: "4 min de lecture",
      category: "Bases Pâtisserie",
      ctaText: "Utiliser le Convertisseur de Moule Gratuit →",
      sections: [
        {
          heading: "Pourquoi il faut calculer la surface et non le diamètre",
          paragraphs: [
            "Une erreur très fréquente consiste à penser qu'un moule de 24 cm ne demande que 20 % d'appareil en plus qu'un moule de 20 cm. En réalité, le volume dépend de la surface (π × rayon²).",
            "Un moule rond de 20 cm a une surface de 314 cm², contre 452 cm² pour un moule de 24 cm : il faut donc 44 % de pâte en plus pour conserver la même hauteur de gâteau.",
          ],
        },
        {
          heading: "Coefficients rapides pour les moules courants",
          paragraphs: [
            "À hauteur de bord équivalente, divisez la surface du nouveau moule par celle du moule d'origine :",
          ],
          bullets: [
            "Cercle 20 cm → 24 cm : multipliez la recette par 1,44",
            "Cercle 24 cm → 20 cm : multipliez la recette par 0,69",
            "Cercle 24 cm → 28 cm : multipliez la recette par 1,36",
            "Moule carré 20×20 cm → rectangulaire 20×30 cm : multipliez par 1,50",
          ],
        },
        {
          heading: "Adapter le temps et la température de cuisson",
          paragraphs: [
            "Si vous ajustez les quantités pour garder la même épaisseur d'appareil, conservez la même température de four. Un moule plus grand demandera simplement 5 à 10 minutes de cuisson supplémentaires pour cuire à cœur.",
            "Ne remplissez jamais un moule au-delà des deux tiers de sa hauteur et vérifiez la cuisson avec la pointe d'un couteau.",
          ],
        },
      ],
    },
  },
  {
    slug: "grams-vs-cups-why-weighing-matters",
    publishedAt: "2026-12-01",
    ctaPath: "/measurement-converter",
    en: {
      title: "Grams vs. Cups: Why Professional Bakers Always Weigh Ingredients",
      description:
        "Understand why volume measurements like cups cause inconsistent baking results and use our standard gram conversion chart for flour, sugar, and butter.",
      readingTime: "3 min read",
      category: "Measurements",
      ctaText: "Open the Measurement Converter →",
      sections: [
        {
          heading: "The Hidden Problem with Measuring Cups",
          paragraphs: [
            "Two people scooping 1 cup of all-purpose flour can easily end up with 115 g or 155 g depending on how tightly packed the flour is. That 35% difference is enough to turn a tender sponge cake into a dry, dense loaf.",
            "Weighing ingredients on a digital kitchen scale eliminates guesswork, speeds up mise en place, and means fewer measuring cups to wash.",
          ],
        },
        {
          heading: "Standard Cup-to-Gram Reference for Baking",
          paragraphs: [
            "When converting American recipes to metric weights, remember that weight depends on ingredient density, not just volume:",
          ],
          bullets: [
            "1 US cup all-purpose flour ≈ 120 g",
            "1 US cup granulated sugar ≈ 200 g",
            "1 US cup packed brown sugar ≈ 215 g",
            "1 US cup unsalted butter (2 sticks) = 227 g",
            "1 US cup water or milk ≈ 240 ml / 240 g",
          ],
        },
      ],
    },
    fr: {
      title: "Grammes vs Cups : Pourquoi Peser ses Ingrédients Change Tout en Pâtisserie",
      description:
        "Comprenez pourquoi les mesures en volume (cups) faussent vos recettes américaines et consultez nos équivalences en grammes pour farine, sucre et beurre.",
      readingTime: "3 min de lecture",
      category: "Unités & Mesures",
      ctaText: "Ouvrir le Convertisseur d'Unités →",
      sections: [
        {
          heading: "Le problème des mesures en volume (cups)",
          paragraphs: [
            "Selon la façon dont on tasse la farine dans une tasse doseuse, 1 cup peut peser entre 115 g et 155 g. Un tel écart suffit à rendre une pâte sablée trop sèche ou un gâteau trop dense.",
            "Utiliser une balance de cuisine garantit des résultats reproductibles à chaque fournée et simplifie la mise en place.",
          ],
        },
        {
          heading: "Équivalences courantes (US Cups vers Grammes)",
          paragraphs: [
            "La conversion d'une cup en grammes dépend de la densité de chaque ingrédient :",
          ],
          bullets: [
            "1 US cup de farine T55 ≈ 120 g",
            "1 US cup de sucre semoule ≈ 200 g",
            "1 US cup de cassonade tassée ≈ 215 g",
            "1 US cup de beurre (2 sticks) = 227 g",
            "1 US cup d'eau ou de lait ≈ 240 ml",
          ],
        },
      ],
    },
  },
  {
    slug: "how-to-scale-tart-and-pie-recipes",
    publishedAt: "2026-12-01",
    ctaPath: "/recipe-scaler",
    en: {
      title: "How to Scale Tart and Pie Recipes for Any Ring Size",
      description:
        "A practical guide to scaling pâte sucrée, pâte brisée, and fillings accurately when switching between 18 cm, 22 cm, 24 cm, and 28 cm tart rings.",
      readingTime: "4 min read",
      category: "Tarts & Pies",
      ctaText: "Scale Your Tart Recipe Now →",
      sections: [
        {
          heading: "Dough vs. Filling: Do They Scale the Same Way?",
          paragraphs: [
            "For tarts and pies, the filling volume scales with the bottom surface area (assuming the ring height stays around 2 to 2.5 cm). The pastry dough also scales closely with area, though smaller tartlets require slightly more dough per square centimeter because of the vertical walls.",
            "As a practical rule in pastry kitchens, using the surface-area multiplier works reliably for rings between 18 cm and 28 cm, and leaves a comfortable margin for lining the edges.",
          ],
        },
        {
          heading: "Handling Fractional Eggs When Scaling",
          paragraphs: [
            "If your scaled recipe calls for 1.4 eggs, do not round blindly — especially in delicate custard or pâte sucrée recipes.",
            "Whisk the whole eggs lightly in a bowl, weigh them (1 medium egg ≈ 50 g), and measure out the exact gram weight you need (for example, 70 g for 1.4 eggs).",
          ],
        },
      ],
    },
    fr: {
      title: "Comment Adapter une Recette de Tarte à N'importe quel Cercle",
      description:
        "Guide pratique pour ajuster la pâte sucrée, la pâte brisée et la garniture entre des cercles à tarte de 18 cm, 22 cm, 24 cm ou 28 cm.",
      readingTime: "4 min de lecture",
      category: "Tartes & Pâtes",
      ctaText: "Ajuster ma Recette de Tarte →",
      sections: [
        {
          heading: "Pâte et garniture : même coefficient ?",
          paragraphs: [
            "Pour les cercles à tarte classiques de 2 à 2,5 cm de hauteur, le volume de garniture suit directement la surface du fond. Le coefficient de surface fonctionne donc très bien entre 18 cm et 28 cm.",
            "Pour des tartelettes individuelles (8 cm), prévoyez environ 10 à 15 % de pâte supplémentaire car la proportion des rebords est plus importante.",
          ],
        },
        {
          heading: "Comment doser une fraction d'œuf avec précision",
          paragraphs: [
            "Si votre recette ajustée demande 1,4 œuf, évitez d'arrondir au hasard, surtout pour une pâte sucrée ou un appareil à flan.",
            "Battez vos œufs en omelette dans un bol, pesez-les (1 œuf moyen ≈ 50 g) et prélevez exactement le poids nécessaire, soit 70 g pour 1,4 œuf.",
          ],
        },
      ],
    },
  },
  {
    slug: "oven-temperature-celsius-fahrenheit-thermostat",
    publishedAt: "2026-12-01",
    ctaPath: "/measurement-converter",
    en: {
      title: "Oven Temperature Guide: Celsius, Fahrenheit, and French Thermostat",
      description:
        "Convert oven temperatures accurately between °C, °F, and French Thermostat (Th.) numbers, plus how to adjust for fan-assisted convection ovens.",
      readingTime: "3 min read",
      category: "Oven & Baking",
      ctaText: "Convert Oven Temperatures →",
      sections: [
        {
          heading: "Understanding French Thermostat Numbers",
          paragraphs: [
            "Many classic French recipes list oven heat as 'Thermostat 6' (Th. 6) instead of degrees. The conversion is simple: multiply the Thermostat number by 30 to get degrees Celsius.",
          ],
          bullets: [
            "Th. 4 = 120°C = 250°F (Very slow / meringues)",
            "Th. 5 = 150°C = 300°F (Slow oven / cheesecakes)",
            "Th. 6 = 180°C = 356°F (Moderate oven / most cakes & tarts)",
            "Th. 7 = 210°C = 410°F (Hot oven / puff pastry & choux)",
            "Th. 8 = 240°C = 465°F (Very hot / pizza & crusty bread)",
          ],
        },
        {
          heading: "Static vs. Convection (Fan) Ovens",
          paragraphs: [
            "Fan-assisted ovens circulate hot air faster and brown exteriors more quickly. If a recipe is written for a conventional static oven and you use convection, lower the temperature by 15°C to 20°C (about 25°F).",
          ],
        },
      ],
    },
    fr: {
      title: "Guide des Températures du Four : Celsius, Fahrenheit et Thermostat",
      description:
        "Tableau complet pour convertir °C, °F et Thermostat (Th.), avec les règles d'ajustement entre chaleur tournante et convection naturelle.",
      readingTime: "3 min de lecture",
      category: "Cuisson & Four",
      ctaText: "Convertir une Température de Four →",
      sections: [
        {
          heading: "La règle simple du Thermostat français",
          paragraphs: [
            "Pour passer d'un numéro de Thermostat (Th.) aux degrés Celsius, il suffit de multiplier le thermostat par 30 :",
          ],
          bullets: [
            "Th. 4 = 120°C = 250°F (Four très doux / meringues)",
            "Th. 5 = 150°C = 300°F (Four doux / cuissons lentes)",
            "Th. 6 = 180°C = 356°F (Four moyen / gâteaux et tartes)",
            "Th. 7 = 210°C = 410°F (Four chaud / pâte feuilletée, choux)",
            "Th. 8 = 240°C = 465°F (Four très chaud / pains et pizzas)",
          ],
        },
        {
          heading: "Chaleur tournante vs convection naturelle",
          paragraphs: [
            "La chaleur tournante cuit de manière plus homogène et plus rapide. Si une recette indique une température en convection naturelle, réduisez de 15°C à 20°C en chaleur tournante.",
          ],
        },
      ],
    },
  },
  {
    slug: "how-to-double-or-halve-a-recipe-safely",
    publishedAt: "2026-12-01",
    ctaPath: "/recipe-scaler",
    en: {
      title: "How to Double or Halve a Recipe Without Messing Up Seasoning",
      description:
        "Not every ingredient scales linearly. Learn which ingredients (like salt, yeast, spices, and alcohol) need special care when scaling recipes up or down.",
      readingTime: "3 min read",
      category: "Cooking Tips",
      ctaText: "Use the Free Recipe Scaler →",
      sections: [
        {
          heading: "Ingredients That Scale Linearly",
          paragraphs: [
            "Base ingredients — flour, sugar, butter, milk, meat, vegetables, and broth — can be doubled or halved directly with no issues.",
          ],
        },
        {
          heading: "Ingredients to Adjust Carefully When Doubling",
          paragraphs: [
            "When multiplying a recipe by 2x or 3x, watch out for these four categories:",
          ],
          bullets: [
            "Salt and strong spices: Start at 1.5x instead of 2x, then taste and adjust at the end.",
            "Baking powder & baking soda: Accurate scaling is fine for 2x, but for 3x or more, slightly reducing leavening prevents metallic aftertaste.",
            "Cooking alcohol (wine, spirits): Evaporation depends on pan surface area, not liquid volume — use roughly 1.5x when doubling a stew or sauce.",
            "Cooking oil for sautéing: Only add enough to coat the bottom of your pan.",
          ],
        },
      ],
    },
    fr: {
      title: "Comment Doubler ou Diviser une Recette Sans Rater l'Assaisonnement",
      description:
        "Tous les ingrédients ne se multiplient pas de façon linéaire. Découvrez comment ajuster le sel, les épices, la levure et l'alcool en cuisine.",
      readingTime: "3 min de lecture",
      category: "Astuces Cuisine",
      ctaText: "Ouvrir le Calculateur de Recette →",
      sections: [
        {
          heading: "Les ingrédients qui se multiplient directement",
          paragraphs: [
            "Les ingrédients de base (farine, beurre, sucre, légumes, viandes, bouillons) suivent parfaitement le coefficient multiplicateur.",
          ],
        },
        {
          heading: "Les exceptions à surveiller quand on double une recette",
          paragraphs: [
            "Lorsque vous multipliez une recette par 2 ou par 3, gardez un œil sur ces éléments :",
          ],
          bullets: [
            "Sel, piment et épices fortes : commencez par 1,5x au lieu de 2x, puis rectifiez l'assaisonnement en fin de cuisson.",
            "Vin et alcools de cuisson : l'évaporation dépend de la surface de la casserole, pas du volume. Utilisez environ 1,5x lorsque vous doublez une sauce.",
            "Huile de cuisson : mettez simplement de quoi couvrir le fond de votre poêle.",
          ],
        },
      ],
    },
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
