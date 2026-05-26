export const TIPOS_LABEL = {
  ruido:       '🔊 Ruido excesivo',
  basura:      '🗑️ Basuras',
  violencia:   '⚠️ Violencia o agresión',
  limites:     '🏠 Límites de propiedad',
  servicios:   '💡 Falla en servicios públicos',
  inseguridad: '🔒 Inseguridad',
  drogas:      '🚫 Consumo de sustancias',
  espacio:     '🏞️ Espacio público',
  otro:        '📝 Otro',
}

export const COMUNAS_LABEL = {
  '13': 'Comuna 13 – El Rodeo',
  '14': 'Comuna 14 – El Poblado',
  '15': 'Comuna 15 – Agua Blanca',
  '21': 'Comuna 21 – Desepaz',
}

export const BADGE_CONFIG = {
  pendiente:  { cls: 'bg-yellow-100 text-yellow-800', label: '⏳ Pendiente' },
  en_proceso: { cls: 'bg-blue-100 text-blue-800',    label: '🔄 En proceso' },
  resuelto:   { cls: 'bg-green-100 text-green-800',  label: '✅ Resuelto' },
}

export const CAT_CONFIG = {
  propuesta: { icon: '💡', label: 'Propuesta',              cls: 'bg-blue-100 text-blue-800' },
  pregunta:  { icon: '❓', label: 'Pregunta',               cls: 'bg-amber-100 text-amber-800' },
  acuerdo:   { icon: '🤝', label: 'Acuerdo de convivencia', cls: 'bg-emerald-100 text-emerald-800' },
  evento:    { icon: '📅', label: 'Evento comunitario',     cls: 'bg-violet-100 text-violet-800' },
}

export const TIPO_COLORS = {
  'Casa de Justicia': 'bg-emerald-100 text-emerald-800',
  'Comisaría':        'bg-blue-100 text-blue-800',
  'JAC':              'bg-amber-100 text-amber-800',
  'ICBF':             'bg-pink-100 text-pink-800',
  'Inspección':       'bg-orange-100 text-orange-800',
  'Personería':       'bg-violet-100 text-violet-800',
}
