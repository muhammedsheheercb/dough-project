export type MenuSample = {
  title: string;
  href: string;
  total: number;
  items: readonly { name: string; price: string }[];
};

export const DONER: MenuSample = {
  title: "Doner",
  href: "/menu#s-3-doner",
  total: 7,
  items: [
    { name: "Doner Wrap", price: "£4.00" },
    { name: "Doner & Chips", price: "£5.50" },
    { name: "Doner Plate", price: "£6.50" },
    { name: "Doner with Rice", price: "£7.00" },
    { name: "Doner Pizza", price: "£4.50" },
    { name: "Doner Fatayer", price: "£4.00" },
  ],
};

export const PIZZAS: MenuSample = {
  title: "Pizzas",
  href: "/menu#s-0-pizzas",
  total: 7,
  items: [
    { name: "Special Pizza", price: "£6.99" },
    { name: "Lamb & Chicken", price: "£6.50" },
    { name: "Lamb & 2 Veg", price: "£6.00" },
    { name: "Chicken & 2 Veg", price: "£5.50" },
    { name: "Pepperoni", price: "£5.00" },
    { name: "Veg Pizza", price: "£4.50" },
  ],
};

export const MILKSHAKES: MenuSample = {
  title: "Milkshakes",
  href: "/menu#s-11-milkshakes",
  total: 15,
  items: [
    { name: "Ferrero Delight", price: "£4.99" },
    { name: "Oreo Blast", price: "£4.99" },
    { name: "Moon Walker", price: "£4.99" },
    { name: "Magic Mint", price: "£4.99" },
    { name: "Snow White", price: "£4.99" },
    { name: "The Bob Marley Shake", price: "£4.99" },
  ],
};

export const WALK_STOPS = [
  {
    image: "/images/shopfront-angle",
    width: 1080,
    height: 1440,
    position: "50% 35%",
    title: "The front",
    text: "The crown on the black fascia, the teal door, the lights on inside.",
  },
  {
    image: "/images/entrance",
    width: 1080,
    height: 1152,
    position: "38% 45%",
    title: "The door",
    text: "Red brick, a wall lamp and the bench where you wait for your order.",
  },
  {
    image: "/images/interior",
    width: 1280,
    height: 853,
    position: "45% 55%",
    title: "The counter",
    text: "Salad bar at the front, the spits turning, the oven glowing at the back.",
  },
  {
    image: "/images/making-pizza",
    width: 1280,
    height: 853,
    position: "58% 50%",
    title: "The dough",
    text: "Stretched by hand on the floured counter, a few steps from the fire.",
  },
  {
    image: "/images/oven",
    width: 1100,
    height: 1467,
    position: "40% 45%",
    title: "The oven",
    text: "The red dome by the brick wall, where every pizza finishes.",
  },
  {
    image: "/images/carving",
    width: 1280,
    height: 853,
    position: "62% 45%",
    title: "The spit",
    text: "Döner carved straight off the spit, into warm bread.",
  },
  {
    image: "/images/collecting",
    width: 1280,
    height: 853,
    position: "55% 45%",
    title: "The pick-up",
    text: "Ordered online, handed over hot at the counter.",
  },
] as const;

export const ORDER_STEPS = [
  "Choose from the menu",
  "Place it online",
  "Collect it hot",
] as const;
