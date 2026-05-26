import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="bg-slate-50 text-slate-900">

      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 w-full z-50 bg-emerald-950/95 backdrop-blur-sm border-b border-emerald-900">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-amber-400 rounded-xl flex items-center justify-center font-black text-emerald-950 text-base select-none">P</div>
            <div>
              <span className="text-white font-bold text-lg leading-none">PazApp</span>
              <span className="text-emerald-400 text-xs ml-2 hidden sm:inline">Cali 2026</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-emerald-300">
            <a href="#problema" className="hover:text-white transition">El Problema</a>
            <a href="#modulos"  className="hover:text-white transition">Módulos</a>
            <a href="#fases"    className="hover:text-white transition">Fases</a>
            <a href="#territorio" className="hover:text-white transition">Territorio</a>
          </div>
          <Link to="/app"
                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm px-4 py-2 rounded-lg transition shadow-lg">
            Abrir App →
          </Link>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="bg-hero-gradient min-h-screen flex flex-col justify-center pt-16">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs sm:text-sm px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Cátedra de la Paz · Ingeniería de Software · Corporación Universitaria Asturias
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-tight mb-6">
            Construyendo paz<br />
            <span className="text-amber-400">desde el código</span>
          </h1>
          <p className="text-emerald-200 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            PazApp es una plataforma digital comunitaria que facilita la gestión pacífica de
            conflictos, el acceso a redes de apoyo y la participación ciudadana en las comunas
            vulnerables de Cali, Valle del Cauca.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/app"
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-base sm:text-lg px-8 py-4 rounded-2xl transition shadow-2xl shadow-amber-900/30">
              Explorar la App Demo →
            </Link>
            <a href="#modulos"
               className="border-2 border-emerald-600/60 text-emerald-200 hover:bg-emerald-900/40 font-semibold text-base sm:text-lg px-8 py-4 rounded-2xl transition">
              Conocer el proyecto
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {[
              { val: '4',    desc: 'Comunas priorizadas' },
              { val: '3',    desc: 'Módulos de acción' },
              { val: '15–45', desc: 'Años, población objetivo' },
              { val: '100%', desc: 'Acceso gratuito' },
            ].map(({ val, desc }) => (
              <div key={desc} className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-5">
                <div className="text-3xl font-black text-amber-400">{val}</div>
                <div className="text-emerald-300 text-xs sm:text-sm mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EL PROBLEMA ===== */}
      <section id="problema" className="bg-slate-900 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader dark label="El contexto" title="El conflicto urbano en Cali"
            subtitle="Las comunas periféricas de Santiago de Cali concentran alta pobreza, desplazamiento y conflicto urbano, con acceso limitado a la justicia y los servicios sociales (DANE, 2022)." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { emoji: '🏘️', num: '13', name: 'El Rodeo',      desc: 'Alta densidad poblacional y conflictos de convivencia recurrentes' },
              { emoji: '🏚️', num: '14', name: 'El Poblado',    desc: 'Vulnerabilidad social y acceso limitado a servicios y justicia' },
              { emoji: '💧', num: '15', name: 'Agua Blanca',   desc: 'Sede del piloto del proyecto. Alta concentración de población desplazada', pilot: true },
              { emoji: '🌆', num: '21', name: 'Desepaz / Potrero Grande', desc: 'Asentamientos informales y conflicto territorial activo' },
            ].map(({ emoji, num, name, desc, pilot }) => (
              <div key={num} className={`bg-slate-800 border rounded-2xl p-6 hover:border-emerald-700/50 transition ${pilot ? 'border-amber-800/50 ring-1 ring-amber-800/30' : 'border-slate-700'}`}>
                <div className="text-4xl mb-3">{emoji}</div>
                <div className={`text-xs font-semibold mb-1 uppercase tracking-wide ${pilot ? 'text-amber-400' : 'text-emerald-400'}`}>
                  Comuna {num}{pilot ? ' · Piloto' : ''}
                </div>
                <h3 className="text-white font-bold text-base mb-2">{name}</h3>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { cls: 'bg-red-950/40 border-red-900/50',    val: 'Alto',    color: 'text-red-400',    desc: 'Índice de conflicto urbano según DANE 2022' },
              { cls: 'bg-orange-950/30 border-orange-900/40', val: 'Limitado', color: 'text-orange-400', desc: 'Acceso a servicios de mediación y justicia' },
              { cls: 'bg-emerald-950/40 border-emerald-900/50', val: 'Alta',    color: 'text-emerald-400', desc: 'Apropiación de smartphones y redes sociales' },
            ].map(({ cls, val, color, desc }) => (
              <div key={val} className={`border rounded-2xl p-6 text-center ${cls}`}>
                <div className={`text-3xl font-black mb-1 ${color}`}>{val}</div>
                <div className="text-slate-300 text-sm">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PREGUNTA PROBLEMATIZADORA ===== */}
      <section className="bg-slate-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-slate-400 font-semibold text-xs uppercase tracking-widest">Pregunta problematizadora</span>
          <blockquote className="mt-6 text-emerald-200 text-lg sm:text-xl italic leading-relaxed border-l-4 border-amber-400 pl-6 text-left">
            ¿Cómo puede el desarrollo e implementación participativa de una plataforma digital comunitaria
            —<strong className="text-amber-400 not-italic">PazApp</strong>— contribuir a la gestión pacífica
            de conflictos, el fortalecimiento del tejido social y la construcción de paz territorial en las
            comunas vulnerables de Cali, Valle del Cauca, durante 2026, desde el ámbito de la Ingeniería de Software?
          </blockquote>
        </div>
      </section>

      {/* ===== MÓDULOS ===== */}
      <section id="modulos" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader label="La solución" title="Tres módulos, una comunidad"
            subtitle="PazApp integra herramientas digitales diseñadas participativamente con y para las comunidades, accesibles desde cualquier smartphone vía enlace de WhatsApp." />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                bg: 'from-emerald-50 to-teal-50 border-emerald-100', icon: '🚨', iconBg: 'bg-emerald-100',
                title: 'Reporte de Conflictos', color: 'text-emerald-500',
                desc: 'Formulario sencillo para describir y ubicar geográficamente un conflicto vecinal. Permite reportes anónimos para proteger la privacidad de quien denuncia.',
                features: ['Categorización por tipo de conflicto', 'Selección de comuna y barrio', 'Opción de anonimato', 'Seguimiento del estado del reporte'],
              },
              {
                bg: 'from-blue-50 to-indigo-50 border-blue-100', icon: '📋', iconBg: 'bg-blue-100',
                title: 'Directorio de Ayuda', color: 'text-blue-500',
                desc: 'Directorio de mediadores comunitarios, conciliadores en equidad, casas de justicia y organizaciones de apoyo cercanas en las comunas priorizadas.',
                features: ['Búsqueda por nombre o servicio', 'Filtro por tipo de entidad', 'Datos de contacto directos', 'Horarios de atención'],
              },
              {
                bg: 'from-violet-50 to-purple-50 border-violet-100', icon: '💬', iconBg: 'bg-violet-100',
                title: 'Foro Comunitario', color: 'text-violet-500',
                desc: 'Espacio digital donde los vecinos publican propuestas, preguntas y construyen acuerdos de convivencia de forma colaborativa y participativa.',
                features: ['Publicación de propuestas y preguntas', 'Sistema de apoyos comunitarios', 'Acuerdos de convivencia', 'Participación vecinal anónima'],
              },
            ].map(({ bg, icon, iconBg, title, color, desc, features }) => (
              <div key={title} className={`bg-gradient-to-br ${bg} border rounded-3xl p-8 hover:shadow-xl transition-shadow`}>
                <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center text-2xl mb-6`}>{icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">{desc}</p>
                <ul className="space-y-2">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className={`font-bold ${color}`}>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/app"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-2xl transition shadow-lg">
              Probar los tres módulos en la demo →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== OBJETIVO GENERAL ===== */}
      <section className="bg-emerald-950 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-emerald-400 font-semibold text-xs uppercase tracking-widest">Objetivo General</span>
          <p className="mt-6 text-white text-lg sm:text-xl leading-relaxed">
            Desarrollar e implementar participativamente{' '}
            <strong className="text-amber-400">PazApp</strong>, una aplicación web progresiva (PWA) de acceso
            libre, que facilite la gestión pacífica de conflictos vecinales, el acceso a redes de apoyo
            comunitario y la participación ciudadana en las comunas vulnerables de Cali, Valle del Cauca,
            durante 2026.
          </p>
        </div>
      </section>

      {/* ===== FASES ===== */}
      <section id="fases" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeader label="Metodología" title="Cuatro fases del proyecto"
            subtitle="Implementación bajo metodología ágil (Scrum) con participación comunitaria en cada etapa" />
          <div className="space-y-5">
            {[
              { n: 1, bg: 'bg-emerald-600 shadow-emerald-200', ring: 'hover:border-emerald-200', badge: 'bg-emerald-100 text-emerald-700', periodo: 'Meses 1–2', title: 'Diagnóstico participativo', desc: 'Talleres en comunas 13, 14, 15 y 21. Identificación de conflictos más frecuentes, nivel de familiaridad con smartphones y funciones prioritarias. Los resultados definen el alcance del desarrollo.' },
              { n: 2, bg: 'bg-blue-600 shadow-blue-200',    ring: 'hover:border-blue-200',    badge: 'bg-blue-100 text-blue-700',    periodo: 'Meses 3–5', title: 'Desarrollo del prototipo', desc: 'Construcción de la PWA con React y Tailwind CSS. Sprints quincenales bajo Scrum con revisiones comunitarias al cierre de cada sprint.' },
              { n: 3, bg: 'bg-amber-500 shadow-amber-200',  ring: 'hover:border-amber-200',   badge: 'bg-amber-100 text-amber-700',  periodo: 'Meses 6–7', title: 'Prueba piloto', desc: 'Implementación en dos Juntas de Acción Comunal de la Comuna 15. La PWA se comparte por enlace de WhatsApp. Jóvenes de la comunidad actúan como monitores.' },
              { n: 4, bg: 'bg-violet-600 shadow-violet-200', ring: 'hover:border-violet-200', badge: 'bg-violet-100 text-violet-700', periodo: 'Mes 8',    title: 'Evaluación y presentación', desc: 'Encuestas y grupos de conversación para medir impacto. Resultados presentados a la Secretaría de Convivencia de Cali y a la universidad.' },
            ].map(({ n, bg, ring, badge, periodo, title, desc }) => (
              <div key={n} className="flex gap-5 items-start">
                <div className={`flex-none w-14 h-14 ${bg} text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg`}>{n}</div>
                <div className={`bg-white border border-slate-200 rounded-2xl p-6 flex-1 ${ring} transition`}>
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${badge}`}>{periodo}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TERRITORIO ===== */}
      <section id="territorio" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader label="Cobertura" title="Territorio y población objetivo"
            subtitle="Santiago de Cali, Valle del Cauca, Colombia — zona urbana con enfoque en comunas periféricas" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-5 text-lg">Población objetivo</h3>
              <div className="space-y-4">
                {[
                  { emoji: '👧', title: 'Adolescentes · 15–17 años', sub: 'Estudiantes de colegios públicos en comunas priorizadas' },
                  { emoji: '🧑', title: 'Jóvenes · 18–28 años',     sub: 'Universitarios y técnicos en situación de vulnerabilidad' },
                  { emoji: '👩‍💼', title: 'Líderes comunitarios · 29–45 años', sub: 'Mujeres líderes y mediadores de conflicto barriales' },
                ].map(({ emoji, title, sub }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="text-2xl mt-0.5">{emoji}</span>
                    <div>
                      <div className="font-semibold text-slate-800 text-sm">{title}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">¿Por qué una PWA?</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Las comunidades objetivo presentan alta apropiación de smartphones pero no siempre tienen
                datos para descargar apps pesadas ni cuentas en Google Play.
              </p>
              <ul className="space-y-2">
                {['Instalable desde un enlace de WhatsApp', 'Sin necesidad de Google Play ni App Store', 'Bajo consumo de datos móviles', 'Funciona en Android, iOS y computador'].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Rasgos socioculturales</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Comunidades afectadas por el conflicto con acceso limitado a la educación superior y el
                mercado laboral formal, marcadas por la estigmatización social.
              </p>
              <div className="space-y-2">
                {['Género mixto, con prioridad en mujeres líderes', 'Personas no binarias en organizaciones sociales', 'Espacios: casas de cultura, JAC, colegios'].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full flex-none" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== JUSTIFICACIÓN ===== */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader dark label="Justificación" title="Tres dimensiones de impacto" />
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { emoji: '🎓', title: 'Para los estudiantes', desc: 'Aplicar conocimientos técnicos de Ingeniería de Software a una problemática real: desarrollo de apps, diseño de interfaces y metodologías ágiles.' },
              { emoji: '🏘️', title: 'Para las comunidades', desc: 'Una herramienta gratuita y de fácil uso para reportar conflictos, conocer a quién acudir y participar en la vida del barrio.' },
              { emoji: '🏛️', title: 'Para la universidad', desc: 'Demostrar que la formación en ingeniería puede conectarse con los retos del posconflicto colombiano, aportando soluciones concretas desde la academia.' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                <div className="text-3xl mb-4">{emoji}</div>
                <h3 className="text-white font-bold mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-hero-gradient py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-5">¿Listo para explorar la demo?</h2>
          <p className="text-emerald-200 text-lg mb-10 leading-relaxed">
            Prueba los tres módulos de PazApp.<br />
            Todos los datos se guardan localmente en tu dispositivo.
          </p>
          <Link to="/app"
                className="inline-block bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xl px-12 py-5 rounded-2xl transition shadow-2xl shadow-emerald-950/50">
            Abrir PazApp Demo →
          </Link>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-emerald-400 text-sm">
            <span>🚨 Reporte de conflictos</span>
            <span>·</span>
            <span>📋 Directorio de ayuda</span>
            <span>·</span>
            <span>💬 Foro comunitario</span>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-slate-950 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center font-black text-emerald-950 select-none">P</div>
              <div>
                <div className="text-white font-bold">PazApp</div>
                <div className="text-slate-500 text-xs">Cali, Valle del Cauca, 2026</div>
              </div>
            </div>
            <div className="text-slate-500 text-sm text-center leading-relaxed">
              Caso Práctico – Parte 3 · Unidad 3: Paz Territorial y Planeación Participativa<br />
              Asignatura: Cátedra de la Paz · Carrera: Ingeniería de Software<br />
              <span className="text-slate-600">Corporación Universitaria Asturias · Mayo 2026</span>
            </div>
            <div className="text-center">
              <p className="text-slate-500 text-xs mb-1">Desarrollado por</p>
              <a href="https://lcifuentes.dev/" target="_blank" rel="noopener noreferrer"
                 className="text-amber-400 hover:text-amber-300 font-semibold text-sm transition">
                Luis Cifuentes
              </a>
              <span className="text-slate-600 mx-2">·</span>
              <a href="https://github.com/lfcifuentes/pazapp" target="_blank" rel="noopener noreferrer"
                 className="text-slate-400 hover:text-slate-300 text-xs transition">
                Ver en GitHub →
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SectionHeader({ label, title, subtitle, dark }) {
  return (
    <div className="text-center mb-14">
      <span className={`font-semibold text-xs uppercase tracking-widest ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
        {label}
      </span>
      <h2 className={`text-3xl sm:text-4xl font-bold mt-3 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl mx-auto leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
