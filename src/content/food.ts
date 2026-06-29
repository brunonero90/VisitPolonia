import { getPolandImage, type PolandImageKey } from "@/content/images";

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  imageKey: PolandImageKey;
  image: string;
}

export const foodItems: FoodItem[] = [
  {
    id: "pierogi",
    name: "Pierogi",
    description:
      "Ravioli polacchi ripieni di carne, formaggio o frutti di bosco. Il piatto più amato del paese.",
    imageKey: "pierogi",
    image: getPolandImage("pierogi", 800),
  },
  {
    id: "zurek",
    name: "Żurek",
    description:
      "Zuppa acida di segale con salsiccia e uovo. Comfort food autentico, perfetto nelle giornate fredde.",
    imageKey: "zurek",
    image: getPolandImage("zurek", 800),
  },
  {
    id: "bigos",
    name: "Bigos",
    description:
      "Stufato di crauti, carne e funghi. Il piatto nazionale, lento e profondo come la storia polacca.",
    imageKey: "bigos",
    image: getPolandImage("bigos", 800),
  },
  {
    id: "oscypek",
    name: "Oscypek",
    description:
      "Formaggio affumicato delle montagne Tatra. Servito caldo con marmellata di mirtilli.",
    imageKey: "oscypek",
    image: getPolandImage("oscypek", 800),
  },
  {
    id: "paczki",
    name: "Pączki",
    description:
      "Dolci fritti ripieni di confettura o crema. Un'istituzione polacca, specialmente a Carnevale.",
    imageKey: "paczki",
    image: getPolandImage("paczki", 800),
  },
];
