import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import { useThemeStore } from '../store/useThemeStore'

export function AppLayout() {
  const totalItems = useCartStore((s) => s.getTotalItems())
  const totalPrice = useCartStore((s) => s.getTotalPrice())
  const clear = useCartStore((s) => s.clear)
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <div className="appShell">
      <header className="topBar">
        <div className="topBarInner">
          <div className="brand">
            <Link to="/" className="brandLink">
              <div className="brandMark" aria-hidden="true">
                FD
              </div>
              <div className="brandText">
                <div className="brandTitle">
                  Food Delivery OS: Uzbek &amp; Tatar Edition
                </div>
                <div className="brandSubtitle">Modern Ethnic Glassmorphism</div>
              </div>
            </Link>
          </div>

          <nav className="mainNav" aria-label="Основная навигация">
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active' : 'navLink'
              }
              to="/"
              end
            >
              Меню
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active' : 'navLink'
              }
              to="/checkout"
            >
              Корзина
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active' : 'navLink'
              }
              to="/orders"
            >
              Заказы
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active' : 'navLink'
              }
              to="/dashboard"
            >
              Дашборд
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active' : 'navLink'
              }
              to="/holidays"
            >
              Праздники
            </NavLink>
            <span className="navDivider" aria-hidden="true" />
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active navLinkChef' : 'navLink navLinkChef'
              }
              to="/chef/menu"
            >
              Повар
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active navLinkChef' : 'navLink navLinkChef'
              }
              to="/chef/orders"
            >
              Кухня
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active navLinkChef' : 'navLink navLinkChef'
              }
              to="/chef/dashboard"
            >
              Выручка
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'navLink active navLinkChef' : 'navLink navLinkChef'
              }
              to="/chef/purchases"
            >
              Закупки
            </NavLink>
          </nav>

          <div className="topBarActions">
            <button
              className="themeToggle"
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Включить светлую тему'
                  : 'Включить тёмную тему'
              }
            >
              {theme === 'dark' ? '☀' : '🌙'}
            </button>

            <Link
              className={`btnPrimary headerCheckout ${totalItems === 0 ? 'isDisabled' : ''}`}
              to={totalItems === 0 ? '#' : '/checkout'}
              aria-disabled={totalItems === 0}
              onClick={(e) => {
                if (totalItems === 0) e.preventDefault()
              }}
            >
              Оформить
            </Link>

            <div className="cartIndicator" role="status" aria-live="polite">
              <div className="cartPill">
                <span className="cartDot" aria-hidden="true" />
                <span className="cartLabel">Корзина</span>
                <span className="cartCount tabularMetrics">{totalItems}</span>
              </div>
              <div className="cartTotal tabularMetrics">
                {formatPrice(totalPrice)}
              </div>
              <button
                className="btnGhost"
                type="button"
                onClick={clear}
                disabled={totalItems === 0}
              >
                Очистить
              </button>
            </div>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  )
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)
}
