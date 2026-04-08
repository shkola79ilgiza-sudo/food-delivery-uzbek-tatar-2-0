import type { IDish } from '../types'

function dishImageDataUri(label: string, a: string, b: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${a}"/>
          <stop offset="1" stop-color="${b}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <text x="70" y="620" font-family="system-ui,sans-serif" font-size="72" font-weight="900" fill="rgba(255,255,255,0.92)">${label.replaceAll('&', '&amp;')}</text>
    </svg>
  `.trim()
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const SEED_DISHES: IDish[] = [
  {
    id: 'dish-plov-kurdyuk',
    name: 'Плов с курдюком',
    price: 590,
    image: dishImageDataUri('Плов', '#C2410C', '#00C4CC'),
    rating: 4.9,
    isHalal: true,
    glycemicIndex: 62,
    category: 'classic',
    caloriesPerPortion: 780,
    isHighCalorie: true,
    aiWeightLossScore: 2,
    aiMassGainScore: 9,
    ingredients: [
      { name: 'Рис', amountPerPortion: 0.2, unit: 'kg' },
      { name: 'Говядина / баранина', amountPerPortion: 0.2, unit: 'kg' },
      { name: 'Курдюк', amountPerPortion: 0.08, unit: 'kg' },
      { name: 'Морковь', amountPerPortion: 0.08, unit: 'kg' },
      { name: 'Лук', amountPerPortion: 0.05, unit: 'kg' },
    ],
  },
  {
    id: 'dish-achichuk',
    name: 'Ачичук',
    price: 180,
    image: dishImageDataUri('Ачичук', '#22C55E', '#79E6E4'),
    rating: 4.7,
    isHalal: true,
    glycemicIndex: 22,
    category: 'salad',
    caloriesPerPortion: 90,
    isHighCalorie: false,
    aiWeightLossScore: 9,
    aiMassGainScore: 3,
    ingredients: [
      { name: 'Помидоры', amountPerPortion: 0.12, unit: 'kg' },
      { name: 'Огурцы', amountPerPortion: 0.12, unit: 'kg' },
      { name: 'Лук репчатый', amountPerPortion: 0.03, unit: 'kg' },
      { name: 'Зелень', amountPerPortion: 0.02, unit: 'kg' },
    ],
  },
  {
    id: 'dish-manty',
    name: 'Манты',
    price: 420,
    image: dishImageDataUri('Манты', '#0EA5E9', '#00C4CC'),
    rating: 4.6,
    isHalal: true,
    glycemicIndex: 52,
    category: 'classic',
    caloriesPerPortion: 520,
    isHighCalorie: false,
    aiWeightLossScore: 4,
    aiMassGainScore: 7,
    ingredients: [
      { name: 'Мука', amountPerPortion: 0.12, unit: 'kg' },
      { name: 'Фарш', amountPerPortion: 0.18, unit: 'kg' },
      { name: 'Лук', amountPerPortion: 0.06, unit: 'kg' },
    ],
  },
  {
    id: 'dish-shurpa',
    name: 'Шурпа',
    price: 390,
    image: dishImageDataUri('Шурпа', '#16A34A', '#00C4CC'),
    rating: 4.7,
    isHalal: true,
    glycemicIndex: 34,
    category: 'diabetic',
    caloriesPerPortion: 210,
    isHighCalorie: false,
    aiWeightLossScore: 8,
    aiMassGainScore: 4,
    ingredients: [
      { name: 'Говядина на бульон', amountPerPortion: 0.15, unit: 'kg' },
      { name: 'Картофель', amountPerPortion: 0.1, unit: 'kg' },
      { name: 'Морковь', amountPerPortion: 0.05, unit: 'kg' },
      { name: 'Вода / бульон', amountPerPortion: 0.35, unit: 'l' },
    ],
  },
]
