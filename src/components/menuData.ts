export type CategoryKey =
  | 'kunafa'
  | 'turkishBaklava'
  | 'arabicBaklava'
  | 'turkishDelight'
  | 'turkishPudding'
  | 'freshJuices'
  | 'mojito'
  | 'hotDrinks'
  | 'coldDrinks';

export const CATEGORY_ORDER: CategoryKey[] = [
  'kunafa',
  'turkishBaklava',
  'arabicBaklava',
  'turkishDelight',
  'turkishPudding',
  'freshJuices',
  'mojito',
  'hotDrinks',
  'coldDrinks',
];

export const MENU: { key: string; category: CategoryKey }[] = [
  { key: 'pistachioTurkishKunafa', category: 'kunafa' },
  { key: 'nutellaKunafa', category: 'kunafa' },
  { key: 'cheeseKunafa', category: 'kunafa' },
  { key: 'kunafaRolls', category: 'kunafa' },
  { key: 'mixedKunafa', category: 'kunafa' },
  { key: 'mixedTurkishBaklava', category: 'turkishBaklava' },
  { key: 'pistachioBaklava', category: 'turkishBaklava' },
  { key: 'walnutBaklava', category: 'turkishBaklava' },
  { key: 'baklavaRolls', category: 'turkishBaklava' },
  { key: 'arabicBaklava', category: 'arabicBaklava' },
  { key: 'borma', category: 'arabicBaklava' },
  { key: 'assabi', category: 'arabicBaklava' },
  { key: 'turkishDelight', category: 'turkishDelight' },
  { key: 'delightWithPistachio', category: 'turkishDelight' },
  { key: 'delightAssorted', category: 'turkishDelight' },
  { key: 'kunafaDelight', category: 'turkishDelight' },
  { key: 'sutlac', category: 'turkishPudding' },
  { key: 'kazandibi', category: 'turkishPudding' },
  { key: 'baklavaPudding', category: 'turkishPudding' },
  { key: 'orangeJuice', category: 'freshJuices' },
  { key: 'lemonMintJuice', category: 'freshJuices' },
  { key: 'mangoJuice', category: 'freshJuices' },
  { key: 'avocadoJuice', category: 'freshJuices' },
  { key: 'classicMojito', category: 'mojito' },
  { key: 'strawberryMojito', category: 'mojito' },
  { key: 'passionMojito', category: 'mojito' },
  { key: 'turkishCoffee', category: 'hotDrinks' },
  { key: 'arabicCoffee', category: 'hotDrinks' },
  { key: 'mintTea', category: 'hotDrinks' },
  { key: 'cappuccino', category: 'hotDrinks' },
  { key: 'latte', category: 'hotDrinks' },
  { key: 'icedLatte', category: 'coldDrinks' },
  { key: 'milkshakes', category: 'coldDrinks' },
  { key: 'lemonade', category: 'coldDrinks' },
];
