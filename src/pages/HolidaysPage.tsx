import { useMemo, useState } from 'react'
import { estimateBudget, pickHolidayAiTip } from '../domain/holidayAi'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import type { IDish } from '../types'

export function HolidaysPage() {
  const dishes = useStorageKey<IDish[]>(STORAGE_KEYS.DISHES, [])
  const avgPrice = useMemo(() => {
    if (!dishes.length) return 450
    return Math.round(
      dishes.reduce((s, d) => s + d.price, 0) / dishes.length,
    )
  }, [dishes])

  const [guests, setGuests] = useState(24)
  const [result, setResult] = useState<{
    budget: number
    tip: string
  } | null>(null)

  function handleCalc() {
    const budget = estimateBudget(guests, avgPrice)
    setResult({
      budget,
      tip: pickHolidayAiTip(guests + budget),
    })
  }

  return (
    <main className="content holidaysPage">
      <h1 className="pageTitle">Праздники · ИИ‑аналитика</h1>
      <p className="pageLead">
        Оценка бюджета: число гостей × средний чек по текущему меню (
        <span className="tabularMetrics">{avgPrice}</span> ₽).
      </p>

      <div className="holidaysCard glassCard">
        <label className="checkoutLabel" htmlFor="guests">
          Количество гостей
        </label>
        <input
          id="guests"
          className="checkoutInput checkoutInputInline tabularMetrics"
          type="number"
          min={1}
          value={guests}
          onChange={(e) =>
            setGuests(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
          }
        />
        <button className="btnPrimary holidaysBtn" type="button" onClick={handleCalc}>
          Рассчитать
        </button>

        {result ? (
          <div className="holidaysResult">
            <div className="holidaysBudget">
              Прогноз бюджета:{' '}
              <strong className="tabularMetrics">
                {new Intl.NumberFormat('ru-RU', {
                  style: 'currency',
                  currency: 'RUB',
                  maximumFractionDigits: 0,
                }).format(result.budget)}
              </strong>
            </div>
            <div className="holidaysAi">
              <div className="holidaysAiLabel">Совет ИИ</div>
              <p className="holidaysAiText">{result.tip}</p>
            </div>
          </div>
        ) : null}
      </div>
    </main>
  )
}
