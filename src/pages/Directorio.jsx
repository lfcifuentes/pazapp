import { useState, useMemo } from 'react'
import { DIRECTORIO } from '../data/directorio.js'
import { TIPO_COLORS } from '../data/constants.js'

const TIPOS = ['Casa de Justicia', 'Comisaría', 'JAC', 'ICBF', 'Inspección', 'Personería']

export default function Directorio() {
  const [query, setQuery]    = useState('')
  const [filtro, setFiltro]  = useState('')

  const resultados = useMemo(() => {
    const q = query.toLowerCase()
    return DIRECTORIO.filter(d => {
      const matchQ   = !q || [d.nombre, d.barrio, d.tipo, ...d.servicios].some(v => v.toLowerCase().includes(q))
      const matchCat = !filtro || d.tipo === filtro
      return matchQ && matchCat
    })
  }, [query, filtro])

  return (
    <>
      <h2 className="text-xl font-bold text-gray-900 mb-1">Directorio de ayuda</h2>
      <p className="text-gray-500 text-sm mb-5 leading-relaxed">
        Encuentra mediadores, conciliadores en equidad, casas de justicia y organizaciones
        de apoyo en las comunas 13, 14, 15 y 21 de Cali.
      </p>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 mb-5">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar por nombre, barrio o servicio..."
          className="flex-1 border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          value={filtro}
          onChange={e => setFiltro(e.target.value)}
          className="border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Todos los tipos</option>
          {TIPOS.map(t => <option key={t} value={t}>{t}s</option>)}
        </select>
      </div>

      {/* Results */}
      {resultados.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <div className="text-sm">Sin resultados para esa búsqueda.</div>
        </div>
      ) : (
        <div className="space-y-3">
          {resultados.map((d, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-semibold text-gray-900 text-sm leading-snug">{d.nombre}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-none ${TIPO_COLORS[d.tipo] || 'bg-gray-100 text-gray-700'}`}>
                  {d.tipo}
                </span>
              </div>
              <p className="text-gray-500 text-xs mb-3 leading-relaxed">{d.descripcion}</p>
              <div className="space-y-1 text-xs text-gray-500 mb-3">
                <div>📍 {d.barrio}, Comuna {d.comuna}</div>
                <div>📞 <span className="font-medium text-gray-700">{d.telefono}</span></div>
                <div>🕐 {d.horario}</div>
              </div>
              <div className="flex flex-wrap gap-1">
                {d.servicios.map(s => (
                  <span key={s} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
