import { useMemo, useState, type ReactNode } from 'react'
import type { ClientFitnessGoal, IDish } from '../types'
import { DishCard } from '../components/DishCard'
import { getDishAiHighlight } from '../domain/aiConsultant'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import { storageSet } from '../adapter.js'

type CategoryId = 'all' | IDish['category']

const CATEGORIES: Array<{
  id: CategoryId
  name: string
  hint: string
  icon: ReactNode
}> = [
  {
    id: 'all',
    name: 'Все блюда',
    hint: 'Полное меню',
    icon: <IconGrid />,
  },
  {
    id: 'classic',
    name: 'Классика',
    hint: 'Сытно и традиционно',
    icon: <IconBowl />,
  },
  {
    id: 'diabetic',
    name: 'Диабетическое меню',
    hint: 'Низкий ГИ',
    icon: <IconHeart />,
  },
  {
    id: 'salad',
    name: 'Салаты и закуски',
    hint: 'Лёгкий старт',
    icon: <IconLeaf />,
  },
]

export function MenuPage() {
  const dishes = useStorageKey<IDish[]>(STORAGE_KEYS.DISHES, [])
  const goal = useStorageKey<ClientFitnessGoal>(
    STORAGE_KEYS.CLIENT_GOAL,
    'none',
  )
  const [category, setCategory] = useState<CategoryId>('all')

  const visibleDishes = useMemo(() => {
    const filtered =
      category === 'all' ? dishes : dishes.filter((d) => d.category === category)
    if (goal === 'none') return filtered
    const scored = filtered.map((d) => {
      const h = getDishAiHighlight(goal, d)
      return { d, rec: h.recommended ? 1 : 0 }
    })
    scored.sort((a, b) => b.rec - a.rec)
    return scored.map((x) => x.d)
  }, [dishes, category, goal])

  function setFitnessGoal(next: ClientFitnessGoal) {
    storageSet(STORAGE_KEYS.CLIENT_GOAL, next)
  }

  return (
    <main className="content">
      <section className="hero">
        <h1 className="heroTitle">Аутентично. Технологично. Премиально.</h1>
        <p className="heroText">
          ИИ‑консультант подсвечивает рекомендации под вашу цель. Меню синхронно
          с кухней: новые блюда от повара появляются здесь сразу.
        </p>
      </section>

      <div className="sectionTitle">ИИ‑консультант</div>
      <section className="aiGoalRow" aria-label="Цель питания">
        <span className="aiGoalLabel">Цель:</span>
        <div className="aiGoalPills">
          <button
            type="button"
            className={
              goal === 'none' ? 'aiGoalPill isActive' : 'aiGoalPill'
            }
            onClick={() => setFitnessGoal('none')}
          >
            Без цели
          </button>
          <button
            type="button"
            className={
              goal === 'weight_loss'
                ? 'aiGoalPill isActive'
                : 'aiGoalPill'
            }
            onClick={() => setFitnessGoal('weight_loss')}
          >
            Похудение
          </button>
          <button
            type="button"
            className={
              goal === 'mass_gain' ? 'aiGoalPill isActive' : 'aiGoalPill'
            }
            onClick={() => setFitnessGoal('mass_gain')}
          >
            Набор массы
          </button>
        </div>
      </section>

      <div className="sectionTitle">Категории</div>
      <section className="categories" aria-label="Категории">
        {CATEGORIES.map((c) => (
          <div
            key={c.id}
            className="categoryCard"
            role="button"
            tabIndex={0}
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setCategory(c.id)
            }}
          >
            <div className="categoryLeft">
              <p className="categoryName">{c.name}</p>
              <p className="categoryHint">{c.hint}</p>
            </div>
            <div className="categoryIcon" aria-hidden="true">
              {c.icon}
            </div>
          </div>
        ))}
      </section>

      <div className="sectionTitle">Меню</div>
      <section className="grid" aria-label="Меню">
        {visibleDishes.map((dish) => {
          const h = getDishAiHighlight(goal, dish)
          const showGi = dish.category === 'diabetic' || dish.glycemicIndex <= 40
          return (
            <DishCard
              key={dish.id}
              dish={dish}
              showGIDot={showGi}
              aiRecommended={h.recommended && goal !== 'none'}
              aiWarnHighCalorie={h.warnHighCalorie && goal !== 'none'}
            />
          )
        })}
      </section>
    </main>
  )
}

function IconGrid() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor">
      <path
        d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconBowl() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor">
      <path
        d="M5 12c0 4 3.1 7 7 7s7-3 7-7H5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 12V9.2c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2V12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor">
      <path
        d="M12 21s-7-4.6-9.4-9.1C.7 8.2 3 5.5 6.3 5.5c1.7 0 3.1.8 3.7 2 .6-1.2 2-2 3.7-2 3.3 0 5.6 2.7 3.7 6.4C19 16.4 12 21 12 21Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconLeaf() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor">
      <path
        d="M6 19c6 0 12-4 12-12-8 0-12 6-12 12Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 15h6" strokeLinecap="round" />
    </svg>
  )
}
