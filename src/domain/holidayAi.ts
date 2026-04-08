const TIPS = [
  'Көп кунак — бәйрәм! Закладка: +12% запаса салатов: гости любят начинать лёгким.',
  'На празднике держите «золотую тройку»: плов, манты, шурпа — и никто не уйдёт голодным.',
  'Если гостей неожиданно больше — увеличьте средний чек закусками: они быстрее готовятся, чем основные блюда.',
  'Бәйрәмгә кергән саен исәнлек табынгызы! Аналитика говорит: заказывайте десерт на 1 порцию на четверых — так баланс идеален.',
  'Прогноз: при >30 гостях выгоднее два повара в смене. Мы уже заложили это в ваш средний чек.',
] as const

export function estimateBudget(guests: number, avgDishPrice: number) {
  return Math.round(guests * avgDishPrice)
}

export function pickHolidayAiTip(seed?: number) {
  const i =
    seed != null
      ? Math.abs(Math.floor(seed)) % TIPS.length
      : Math.floor(Math.random() * TIPS.length)
  return TIPS[i]!
}
