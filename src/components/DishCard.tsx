import type { IDish } from '../types'
import { useCartStore } from '../store/useCartStore'

type DishCardProps = {
  dish: IDish
  showGIDot?: boolean
  aiRecommended?: boolean
  aiWarnHighCalorie?: boolean
}

export function DishCard({
  dish,
  showGIDot,
  aiRecommended,
  aiWarnHighCalorie,
}: DishCardProps) {
  const add = useCartStore((s) => s.add)
  const giTone = getGITone(dish.glycemicIndex)

  const cardClass = [
    'dishCard',
    aiRecommended ? 'dishCard--recommended' : '',
    aiWarnHighCalorie ? 'dishCard--warn' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClass}>
      <div className="dishMedia">
        <img
          className="dishImage"
          src={dish.image}
          alt={dish.name}
          loading="lazy"
        />
        <div className="dishBadges">
          <span
            className="badge rating tabularMetrics"
            aria-label={`Рейтинг ${dish.rating}`}
          >
            ★ {dish.rating.toFixed(1)}
          </span>
          {dish.isHalal ? <span className="badge halal">Halal</span> : null}
          {aiRecommended ? (
            <span className="badge aiRec">ИИ: рекомендуем</span>
          ) : null}
          {aiWarnHighCalorie ? (
            <span className="badge aiWarn">Высококалорийное</span>
          ) : null}
        </div>
      </div>

      <div className="dishBody">
        <div className="dishTop">
          <div className="dishNameRow">
            {showGIDot ? (
              <span
                className={`giDot ${giTone}`}
                aria-label={`Гликемический индекс ${dish.glycemicIndex}`}
                title={`ГИ ${dish.glycemicIndex}`}
              />
            ) : null}
            <h3 className="dishName">{dish.name}</h3>
          </div>
          <div className="dishPrice tabularMetrics">{formatPrice(dish.price)}</div>
        </div>
        <div className="dishMetaLine tabularMetrics">
          {dish.caloriesPerPortion} ккал · ГИ {dish.glycemicIndex}
        </div>

        <button className="btnPrimary" type="button" onClick={() => add(dish)}>
          В корзину
        </button>
      </div>
    </article>
  )
}

function getGITone(glycemicIndex: number) {
  if (glycemicIndex <= 45) return 'low'
  if (glycemicIndex <= 60) return 'mid'
  return 'high'
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)
}
