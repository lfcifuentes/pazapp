import { Link, NavLink, Outlet } from 'react-router-dom'

const TABS = [
  { to: 'reportes',   label: '🚨 Reportar' },
  { to: 'directorio', label: '📋 Directorio' },
  { to: 'foro',       label: '💬 Foro' },
]

export default function AppLayout() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-gray-600 text-xl leading-none" title="Volver al inicio">
            ←
          </Link>
          <div className="w-9 h-9 bg-amber-400 rounded-xl flex items-center justify-center font-black text-emerald-950 text-sm select-none">
            P
          </div>
          <div>
            <span className="font-black text-gray-900">PazApp</span>
            <span className="text-gray-400 text-xs ml-1.5">Cali · Demo</span>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-xs text-gray-400">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            Solo localStorage
          </div>
        </div>
      </header>

      {/* Tab Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-[57px] z-10">
        <div className="max-w-2xl mx-auto flex">
          {TABS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex-1 py-3.5 text-sm font-semibold text-center border-b-2 transition-colors ${
                  isActive
                    ? 'text-emerald-700 border-emerald-600'
                    : 'text-gray-400 border-transparent hover:text-slate-500'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Page content */}
      <main className="max-w-2xl mx-auto px-4 py-6 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
