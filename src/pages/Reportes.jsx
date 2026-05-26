import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useToast } from '../context/ToastContext.jsx'
import { TIPOS_LABEL, COMUNAS_LABEL, BADGE_CONFIG } from '../data/constants.js'

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

function formatDate(iso) {
  const diff = Math.floor((Date.now() - new Date(iso)) / 1000)
  if (diff < 60)    return 'Hace un momento'
  if (diff < 3600)  return `Hace ${Math.floor(diff / 60)} min`
  if (diff < 86400) return `Hace ${Math.floor(diff / 3600)} h`
  return new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Reportes() {
  const [reportes, setReportes] = useLocalStorage('pazapp_reportes', [])
  const [anonimo, setAnonimo] = useState(false)
  const showToast = useToast()

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    setReportes(prev => [...prev, {
      id:          genId(),
      tipo:        fd.get('tipo'),
      descripcion: fd.get('descripcion'),
      comuna:      fd.get('comuna'),
      barrio:      fd.get('barrio') || '',
      anonimo,
      nombre:      anonimo ? '' : (fd.get('nombre') || ''),
      fecha:       new Date().toISOString(),
      estado:      'pendiente',
    }])
    e.target.reset()
    setAnonimo(false)
    showToast('✅ Reporte enviado correctamente')
  }

  function handleLimpiar() {
    if (!confirm('¿Eliminar todos los reportes? Esta acción no se puede deshacer.')) return
    setReportes([])
    showToast('🗑️ Reportes eliminados')
  }

  return (
    <>
      <h2 className="text-xl font-bold text-gray-900 mb-1">Reportar un conflicto</h2>
      <p className="text-gray-500 text-sm mb-5 leading-relaxed">
        Describe la situación. Tu reporte ayuda a la comunidad a encontrar soluciones pacíficas.
        Puedes hacerlo de forma anónima.
      </p>

      {/* ── Form ── */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-5 mb-7 space-y-4 shadow-sm">

        <Field label="Tipo de conflicto" required>
          <select name="tipo" required className={selectCls}>
            <option value="">Selecciona una categoría...</option>
            {Object.entries(TIPOS_LABEL).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </Field>

        <Field label="Descripción" required>
          <textarea
            name="descripcion" required rows={3}
            placeholder="Describe brevemente la situación..."
            className={`${inputCls} resize-none`}
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Comuna" required>
            <select name="comuna" required className={selectCls}>
              <option value="">Selecciona...</option>
              {Object.entries(COMUNAS_LABEL).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </Field>
          <Field label="Barrio">
            <input type="text" name="barrio" placeholder="Nombre del barrio" className={inputCls} />
          </Field>
        </div>

        <label className="flex items-start gap-3 p-3.5 bg-amber-50 border border-amber-100 rounded-xl cursor-pointer">
          <input
            type="checkbox" checked={anonimo} onChange={e => setAnonimo(e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-emerald-600 flex-none"
          />
          <span className="text-sm text-gray-700 leading-snug">
            <span className="font-semibold">Reporte anónimo</span> — no se guardará tu nombre ni información de contacto
          </span>
        </label>

        {!anonimo && (
          <Field label="Tu nombre (opcional)">
            <input type="text" name="nombre" placeholder="Nombre o apodo" className={inputCls} />
          </Field>
        )}

        <button type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold py-3 rounded-xl transition text-sm">
          Enviar reporte
        </button>
      </form>

      {/* ── List ── */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-800">Mis reportes</h3>
        {reportes.length > 0 && (
          <button onClick={handleLimpiar} className="text-xs text-red-400 hover:text-red-600 transition">
            Limpiar todo
          </button>
        )}
      </div>

      {reportes.length === 0 ? (
        <Empty icon="📭" text="No hay reportes aún. Usa el formulario para enviar el primero." />
      ) : (
        <div className="space-y-3">
          {[...reportes].reverse().map(r => {
            const badge = BADGE_CONFIG[r.estado] || BADGE_CONFIG.pendiente
            return (
              <div key={r.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="font-semibold text-gray-900 text-sm">{TIPOS_LABEL[r.tipo] || r.tipo}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-none ${badge.cls}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{r.descripcion}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400">
                  <span>📍 {COMUNAS_LABEL[r.comuna] || 'Comuna ' + r.comuna}{r.barrio ? ' · ' + r.barrio : ''}</span>
                  <span>🕐 {formatDate(r.fecha)}</span>
                  <span>{r.anonimo ? '👤 Anónimo' : '👤 ' + (r.nombre || 'Sin nombre')}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

/* ── Shared helpers ── */
const inputCls  = 'w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent'
const selectCls = `${inputCls} bg-white`

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  )
}

function Empty({ icon, text }) {
  return (
    <div className="text-center py-12 text-gray-400">
      <div className="text-4xl mb-3">{icon}</div>
      <div className="text-sm">{text}</div>
    </div>
  )
}
