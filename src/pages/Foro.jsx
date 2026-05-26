import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useToast } from '../context/ToastContext.jsx'
import { CAT_CONFIG } from '../data/constants.js'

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

export default function Foro() {
  const [posts, setPosts] = useLocalStorage('pazapp_foro', [])
  const showToast = useToast()

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    setPosts(prev => [...prev, {
      id:        genId(),
      titulo:    fd.get('titulo'),
      contenido: fd.get('contenido'),
      categoria: fd.get('categoria'),
      autor:     fd.get('autor') || 'Anónimo',
      fecha:     new Date().toISOString(),
      apoyos:    0,
    }])
    e.target.reset()
    showToast('✅ Publicado en el foro')
  }

  function apoyar(id) {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, apoyos: p.apoyos + 1 } : p))
  }

  function handleLimpiar() {
    if (!confirm('¿Eliminar todas las publicaciones del foro?')) return
    setPosts([])
    showToast('🗑️ Foro vaciado')
  }

  return (
    <>
      <h2 className="text-xl font-bold text-gray-900 mb-1">Foro comunitario</h2>
      <p className="text-gray-500 text-sm mb-5 leading-relaxed">
        Publica propuestas, preguntas o acuerdos de convivencia para tu barrio.
        La comunidad puede apoyar las ideas que le parezcan importantes.
      </p>

      {/* ── Form ── */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-5 mb-7 space-y-4 shadow-sm">

        <div>
          <label className={labelCls}>Título <span className="text-red-400">*</span></label>
          <input
            type="text" name="titulo" required
            placeholder="¿Cuál es tu propuesta, pregunta o acuerdo?"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Contenido <span className="text-red-400">*</span></label>
          <textarea
            name="contenido" required rows={3}
            placeholder="Explica tu idea con detalle. Entre más claro, más apoyo puede recibir..."
            className={`${inputCls} resize-none`}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Categoría <span className="text-red-400">*</span></label>
            <select name="categoria" required className={`${inputCls} bg-white`}>
              <option value="">Selecciona...</option>
              {Object.entries(CAT_CONFIG).map(([val, { icon, label }]) => (
                <option key={val} value={val}>{icon} {label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Tu nombre</label>
            <input type="text" name="autor" placeholder="Déjalo en blanco para anónimo" className={inputCls} />
          </div>
        </div>

        <button type="submit"
                className="w-full bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white font-bold py-3 rounded-xl transition text-sm">
          Publicar en el foro
        </button>
      </form>

      {/* ── List ── */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-800">Publicaciones recientes</h3>
        {posts.length > 0 && (
          <button onClick={handleLimpiar} className="text-xs text-red-400 hover:text-red-600 transition">
            Limpiar todo
          </button>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-3">💬</div>
          <div className="text-sm">El foro está vacío. ¡Publica la primera propuesta!</div>
        </div>
      ) : (
        <div className="space-y-3">
          {[...posts].reverse().map(p => {
            const cat = CAT_CONFIG[p.categoria] || { icon: '📝', label: p.categoria, cls: 'bg-gray-100 text-gray-700' }
            return (
              <div key={p.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-start gap-2.5 mb-2">
                  <span className="text-xl mt-0.5 flex-none">{cat.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm leading-snug mb-1">{p.titulo}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cat.cls}`}>{cat.label}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{p.contenido}</p>
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs text-gray-400 flex items-center gap-3">
                    <span>👤 {p.autor}</span>
                    <span>🕐 {formatDate(p.fecha)}</span>
                  </div>
                  <button
                    onClick={() => apoyar(p.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border border-emerald-200 text-emerald-700 hover:bg-emerald-50 active:bg-emerald-100 transition select-none"
                  >
                    👍 Apoyar
                    <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-lg font-bold">
                      {p.apoyos}
                    </span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

const labelCls = 'block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5'
const inputCls = 'w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent'
