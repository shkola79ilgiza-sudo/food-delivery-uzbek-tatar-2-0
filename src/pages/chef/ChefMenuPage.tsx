import { useState, type FormEvent } from 'react'
import type { MenuCategory, IDish } from '../../types'
import { STORAGE_KEYS, storageGet, storageSet } from '../../adapter.js'
import { dishImageDataUri } from '../../lib/dishPlaceholder'

function newDishId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `dish-${Date.now()}`
}

export function ChefMenuPage() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState(350)
  const [category, setCategory] = useState<MenuCategory>('classic')
  const [calories, setCalories] = useState(400)
  const [glycemicIndex, setGlycemicIndex] = useState(50)
  const [message, setMessage] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    const dishes = storageGet(STORAGE_KEYS.DISHES, []) as IDish[]
    const dish: IDish = {
      id: newDishId(),
      name: name.trim(),
      price: Math.max(0, price),
      image: dishImageDataUri(name.trim(), '#00C4CC', '#79E6E4'),
      rating: 4.5,
      isHalal: true,
      glycemicIndex: Math.max(0, Math.min(100, glycemicIndex)),
      category,
      caloriesPerPortion: Math.max(0, calories),
      isHighCalorie: calories >= 600,
      aiWeightLossScore: calories <= 200 ? 8 : calories <= 450 ? 5 : 3,
      aiMassGainScore: calories >= 650 ? 9 : calories >= 400 ? 6 : 4,
      ingredients: [
        { name: 'Мука', amountPerPortion: 0.1, unit: 'kg' },
        { name: 'Фарш / начинка', amountPerPortion: 0.15, unit: 'kg' },
      ],
    }
    storageSet(STORAGE_KEYS.DISHES, [dish, ...dishes])
    setMessage(`Блюдо «${dish.name}» добавлено и уже в меню клиента.`)
    setName('')
  }

  return (
    <main className="content chefPage">
      <h1 className="pageTitle">Повар · Управление меню</h1>
      <p className="pageLead">
        Новые позиции сразу попадают в массив dishes в localStorage — клиент
        видит их без перезагрузки приложения.
      </p>
      <form className="chefForm glassCard" onSubmit={handleSubmit}>
        <label className="checkoutLabel" htmlFor="dishName">
          Название
        </label>
        <input
          id="dishName"
          className="checkoutInput"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например: Эчпочмак"
          required
        />
        <div className="chefFormRow">
          <div>
            <label className="checkoutLabel" htmlFor="dishPrice">
              Цена, ₽
            </label>
            <input
              id="dishPrice"
              className="checkoutInput tabularMetrics"
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="checkoutLabel" htmlFor="dishCat">
              Категория
            </label>
            <select
              id="dishCat"
              className="checkoutInput"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as MenuCategory)
              }
            >
              <option value="classic">Классика</option>
              <option value="diabetic">Диабетическое</option>
              <option value="salad">Салаты / закуски</option>
            </select>
          </div>
        </div>
        <div className="chefFormRow">
          <div>
            <label className="checkoutLabel" htmlFor="dishCal">
              Ккал / порция
            </label>
            <input
              id="dishCal"
              className="checkoutInput tabularMetrics"
              type="number"
              min={0}
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="checkoutLabel" htmlFor="dishGi">
              ГИ
            </label>
            <input
              id="dishGi"
              className="checkoutInput tabularMetrics"
              type="number"
              min={0}
              max={100}
              value={glycemicIndex}
              onChange={(e) => setGlycemicIndex(Number(e.target.value))}
            />
          </div>
        </div>
        <button className="btnPrimary" type="submit">
          Сохранить блюдо
        </button>
        {message ? <p className="chefMessage">{message}</p> : null}
      </form>
    </main>
  )
}
