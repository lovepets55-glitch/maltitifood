export type Dish = {
  name: string
  price: number
  desc: string
}

export type MenuCategory = {
  title: string
  emoji: string
  note: string
  dishes: Array<Dish>
}

// SAMPLE MENU DATA — swap in Maltiti's real dishes and prices before publishing.
export const menu: Array<MenuCategory> = [
  {
    title: 'Street Food & Kenkey',
    emoji: '🌶',
    note: 'from 40 GHS',
    dishes: [
      {
        name: 'Kenkey with Fish & Pepper',
        price: 40,
        desc: 'Fermented corn kenkey, fried fish, and a fresh pepper sauce.',
      },
      {
        name: 'Waakye Special',
        price: 40,
        desc: 'Rice and beans with gari, shito, egg, and your choice of protein.',
      },
      {
        name: 'Kenkey with Assorted Fish',
        price: 50,
        desc: 'Kenkey served with a mix of assorted fish and pepper sauce.',
      },
    ],
  },
  {
    title: 'Rice Dishes',
    emoji: '🍚',
    note: 'from 45 GHS',
    dishes: [
      {
        name: 'Jollof Rice with Chicken',
        price: 45,
        desc: 'Smoky jollof rice with grilled chicken and a side salad.',
      },
      {
        name: 'Fried Rice with Chicken',
        price: 45,
        desc: 'Vegetable fried rice, grilled chicken, and a light sauce.',
      },
    ],
  },
  {
    title: 'Shawarma',
    emoji: '🥙',
    note: 'SERVED 6:00 PM – 11:00 PM',
    dishes: [
      {
        name: 'Regular Chicken Shawarma',
        price: 40,
        desc: 'Grilled chicken shawarma wrapped with fresh vegetables and sauce.',
      },
      {
        name: 'Loaded Beef Shawarma',
        price: 55,
        desc: 'Beef shawarma loaded with extra cheese, sausage, and sauce.',
      },
    ],
  },
  {
    title: 'Signature Platters',
    emoji: '🍖',
    note: 'from 60 GHS',
    dishes: [
      {
        name: "Maltiti's Classic Platter",
        price: 60,
        desc: 'Our signature hearty platter — rice, grilled protein, plantain, and coleslaw.',
      },
      {
        name: 'Mixed Grill Platter',
        price: 75,
        desc: 'A generous mix of grilled chicken, beef, and sausage with sides.',
      },
      {
        name: 'Deluxe Seafood Platter',
        price: 90,
        desc: 'Prawns, calamari, and grilled fish on a bed of jollof rice.',
      },
    ],
  },
]

export const WHATSAPP_NUMBER = '233539721260' // 053 972 1260 in international format
