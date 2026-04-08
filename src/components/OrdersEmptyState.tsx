import { Link } from 'react-router-dom'

/** Дружелюбный empty state в национальном колорите + декоративная SVG-иллюстрация. */
export function OrdersEmptyState() {
  return (
    <div className="emptyState glassCard">
      <div className="emptyStateIllu" aria-hidden="true">
        <svg
          className="emptyStateSvg"
          viewBox="0 0 400 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="esBowl" x1="80" y1="40" x2="320" y2="220">
              <stop stopColor="#00C4CC" stopOpacity="0.35" />
              <stop offset="1" stopColor="#79E6E4" stopOpacity="0.12" />
            </linearGradient>
            <filter id="esGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect
            x="48"
            y="48"
            width="304"
            height="164"
            rx="20"
            stroke="url(#esBowl)"
            strokeWidth="2"
            opacity="0.55"
          />
          <path
            d="M100 120c20-18 45-28 100-28s80 10 100 28 20 42 20 64H80c0-22 8-46 20-64z"
            fill="rgba(0,196,204,0.12)"
            stroke="rgba(0,196,204,0.55)"
            strokeWidth="2"
            filter="url(#esGlow)"
          />
          <ellipse cx="200" cy="118" rx="78" ry="14" fill="rgba(0,196,204,0.18)" />
          <circle cx="140" cy="108" r="6" fill="#F59E0B" opacity="0.85" />
          <circle cx="190" cy="100" r="5" fill="#22C55E" opacity="0.75" />
          <circle cx="235" cy="112" r="5" fill="#EF4444" opacity="0.55" />
          <path
            d="M70 200h260"
            stroke="rgba(0,196,204,0.35)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="200"
            y="232"
            textAnchor="middle"
            fill="currentColor"
            opacity="0.45"
            fontSize="11"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            letterSpacing="0.2em"
          >
            ◆ ORNAMENT ◆
          </text>
        </svg>
      </div>
      <h2 className="emptyStateTitle">Кәсәгез буш — әмма өст алдыннан аш!</h2>
      <p className="emptyStateLead">
        Заказов пока нет, как без казылыка без дастархана. Выберите плов, манты
        или шурпу — и пусть дорога домой пахнет домом.
      </p>
      <p className="emptyStateHint">
        «Плов — бу дастарханның йөрәге» · Доставим тепло и вкус, как в гостях у
        бабушки.
      </p>
      <Link className="emptyStateCta btnPrimary" to="/">
        Перейти в меню
      </Link>
    </div>
  )
}
