function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const daysAgo = (n) => new Date(Date.now() - n * 86_400_000).toISOString()

export function initSeed() {
  if (localStorage.getItem('pazapp_seeded')) return

  localStorage.setItem('pazapp_reportes', JSON.stringify([
    {
      id: genId(), tipo: 'ruido', estado: 'pendiente', anonimo: false,
      nombre: 'Doña Carmen', barrio: 'El Vergel', comuna: '15',
      descripcion: 'El vecino del segundo piso pone música a todo volumen después de las 11pm los fines de semana. Ya hablé con él pero no hace caso.',
      fecha: daysAgo(3),
    },
    {
      id: genId(), tipo: 'basura', estado: 'en_proceso', anonimo: true,
      nombre: '', barrio: 'Agua Blanca', comuna: '15',
      descripcion: 'Hay un punto de basura ilegal en la esquina de la carrera 36 con calle 72. Llevan semanas acumulando escombros y el aseo no viene.',
      fecha: daysAgo(7),
    },
    {
      id: genId(), tipo: 'inseguridad', estado: 'resuelto', anonimo: true,
      nombre: '', barrio: 'El Rodeo', comuna: '13',
      descripcion: 'En el parque del barrio varios jóvenes asaltaban a quienes pasaban en la noche. Las familias ya no podían usar el parque.',
      fecha: daysAgo(14),
    },
  ]))

  localStorage.setItem('pazapp_foro', JSON.stringify([
    {
      id: genId(), categoria: 'propuesta', apoyos: 14,
      titulo: 'Propuesta: Mingas de limpieza cada primer sábado del mes',
      contenido: 'Propongo organizar una minga comunitaria mensual para limpiar calles y espacios públicos del barrio. Necesitamos al menos 20 vecinos y apoyo de la JAC para conseguir los implementos de aseo. ¿Quién se apunta?',
      autor: 'Juan García', fecha: daysAgo(2),
    },
    {
      id: genId(), categoria: 'pregunta', apoyos: 7,
      titulo: '¿Cómo puedo acceder a la Casa de Justicia?',
      contenido: 'Tengo un problema con mi vecino por los límites del patio trasero y quiero buscar mediación. ¿Alguien sabe cómo funciona la Casa de Justicia de Agua Blanca? ¿Hay que pedir cita o se puede ir directamente?',
      autor: 'Anónimo', fecha: daysAgo(5),
    },
    {
      id: genId(), categoria: 'acuerdo', apoyos: 23,
      titulo: 'Acuerdo: No parquear motos en el andén del Bloque 4',
      contenido: 'Los residentes del bloque 4 acordamos en la reunión del martes no parquear motos en el andén para que las personas con movilidad reducida y los niños puedan circular con seguridad. Pedimos respeto a este acuerdo comunitario.',
      autor: 'Comité de Convivencia Bloque 4', fecha: daysAgo(10),
    },
    {
      id: genId(), categoria: 'evento', apoyos: 31,
      titulo: 'Bazaar comunitario este sábado en el parque principal',
      contenido: 'Invitamos a todos los vecinos al bazaar comunitario que se realizará este sábado a las 10am en el parque principal. Habrá venta de alimentos, juegos para niños y presentación del coro juvenil del colegio. ¡Entrada libre!',
      autor: 'JAC Barrio Julio Rincón', fecha: daysAgo(1),
    },
  ]))

  localStorage.setItem('pazapp_seeded', '1')
}
