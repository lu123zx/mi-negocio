import { ServiceItem, PlanItem, TestimonialItem, FaqItem } from '../types';

// Single source of truth for contact details. Update here and every
// component (header, footer, WhatsApp button, forms, etc.) stays in sync.
export const CONTACT = {
  whatsappNumber: '56987654321',
  whatsappDisplay: '+56 9 8765 4321',
  email: 'contacto@techflow.cl',
};

export const METRICS = [
  { label: 'Tiempo de respuesta remoto', value: '< 15 min', note: 'Atención en línea e intervención inmediata' },
  { label: 'Sistemas gestionados 100% online', value: '+1.200', note: 'Computadores y servidores a lo largo de Chile' },
  { label: 'Años de soporte remoto a pymes', value: '+8 años', note: 'Continuidad operativa desde cualquier lugar' },
];

export const PAIN_POINTS = [
  {
    quote: "Se cayó el sistema el lunes a las 9 am y estuvimos esperando horas a que viniera un técnico a mover un cable.",
    subtext: "Perder tiempo esperando visitas presenciales innecesarias paraliza las ventas y la facturación de tu pyme."
  },
  {
    quote: "Nos cobraron una fortuna por una revisión presencial básica que se podía resolver en 10 minutos por internet.",
    subtext: "Cobros por traslados y soluciones de parche sin monitoreo continuo terminan costando el doble."
  },
  {
    quote: "Compramos licencias carísimas que nadie usa y no tengo visibilidad en tiempo real del estado de nuestros computadores.",
    subtext: "Falta de gestión remota centralizada y desperdicio de presupuesto por no contar con control en la nube."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'soporte-ti',
    title: 'Soporte TI 100% Online y Remoto',
    description: 'Resolvemos el 99% de los problemas en minutos vía acceso remoto seguro, sin esperar traslados ni interrumpir a tu personal.',
    iconName: 'ShieldCheck',
    bullets: [
      'Mesa de ayuda directa en línea con conexión remota en segundos.',
      'Mantenimiento preventivo silencioso en segundo plano sin detener tu trabajo.',
      'Monitoreo en tiempo real de discos, antivirus, actualizaciones y respaldos.'
    ]
  },
  {
    id: 'desarrollo-web',
    title: 'Desarrollo Web y E-commerce Cloud',
    description: 'Sitios web y tiendas online administradas 100% en la nube, optimizados para vender en todo Chile.',
    iconName: 'Globe',
    bullets: [
      'Páginas ultra rápidas administrables desde cualquier dispositivo.',
      'Integración con pasarelas de pago locales (Webpay, Mercado Pago, Flow).',
      'Mantenimiento continuo, certificados SSL y copias de seguridad automáticas.'
    ]
  },
  {
    id: 'automatizacion',
    title: 'Automatización de Procesos en la Nube',
    description: 'Conectamos tus sistemas en línea para eliminar tareas repetitivas y conectar tu gestión comercial.',
    iconName: 'Zap',
    bullets: [
      'Integración automática entre tu e-commerce, facturación SII y CRM.',
      'Generación y envío remoto de reportes diarios sin intervención manual.',
      'Cero planillas duplicadas y reducción total de errores de digitación.'
    ]
  },
  {
    id: 'redes-infraestructura',
    title: 'Infraestructura Cloud y Redes',
    description: 'Gestión remota de servidores, VPNs para teletrabajo y respaldos diarios cifrados en la nube.',
    iconName: 'Server',
    bullets: [
      'Respaldos automáticos fuera de sitio (Cloud Backup) ante fallas o ransomware.',
      'Acceso remoto seguro (VPN) para que tu equipo trabaje desde donde quiera.',
      'Administración de licencias corporativas Microsoft 365 y Google Workspace.'
    ]
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Diagnóstico 100% Online',
    description: 'Ejecutamos una auditoría remota rápida y segura de tus equipos, licencias y red sin interrumpir la jornada de tu equipo y sin costo alguno.'
  },
  {
    number: '02',
    title: 'Implementación Cloud',
    description: 'Configuramos nuestras herramientas de monitoreo preventivo y mesa de ayuda remota en menos de 48 horas. Todo queda listo para operar en línea.'
  },
  {
    number: '03',
    title: 'Soporte Continuo en Línea',
    description: 'Ante cualquier duda o falla, tu personal hace clic y nos conectamos en menos de 15 minutos para resolverlo. Gestión 100% transparente y ágil.'
  }
];

export const PLANS: PlanItem[] = [
  {
    id: 'plan-inicial',
    name: 'Plan Inicial Remoto',
    price: '5 UF',
    teamSize: '10 a 15 equipos',
    description: 'Soporte 100% en línea pensado para pymes que quieren gestión remota eficiente y sin esperas.',
    highlighted: false,
    features: [
      'Mesa de ayuda remota ilimitada (Chile entero)',
      'Monitoreo preventivo de equipos y antivirus',
      'Configuración de respaldos automáticos en la nube',
      'Asistencia técnica en línea garantizada en < 15 min',
      'Soporte presencial de contingencia en RM si fuese indispensable'
    ]
  },
  {
    id: 'plan-crecimiento',
    name: 'Plan Crecimiento Cloud',
    price: '8 UF',
    teamSize: '16 a 25 equipos',
    description: 'El más elegido por pymes dinámicas que operan con teletrabajo u oficinas híbridas en Chile.',
    highlighted: true,
    features: [
      'Todo lo del Plan Inicial Remoto',
      'Monitoreo cloud 24/7 de servidores y servicios en línea',
      'Administración centralizada de licencias 365 / Workspace',
      'Protección anti-ransomware y seguridad cloud',
      'Atención remota prioritaria garantizada en < 10 minutos',
      'Respaldo presencial urgente en Santiago de ser necesario'
    ]
  },
  {
    id: 'plan-empresa',
    name: 'Plan Empresa Integral',
    price: '12 UF',
    teamSize: '26 a 35+ equipos',
    description: 'Cobertura remota total para pymes con equipos distribuidos en varias ciudades o modalidad híbrida.',
    highlighted: false,
    features: [
      'Atención remota prioritaria e inmediata de cabecera',
      'Ingeniero cloud dedicado a la gestión de tu cuenta',
      'Auditoría continua de ciberseguridad y accesos remotos',
      'Automatización cloud de 2 procesos comerciales al año',
      'Gestión integral de servidores cloud, VPN y usuarios',
      'Soporte extendido para imprevistos fuera de horario'
    ]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonio-1',
    quote: "A diferencia de otros proveedores que querían mandarnos un técnico presencial cada vez que algo fallaba, TechFlow resuelve todo de forma remota en 5 minutos. Tenemos colaboradores en Santiago, Viña y Concepción y todos reciben el mismo soporte impecable.",
    author: "Roberto M.",
    role: "Gerente General",
    company: "Sector Comercio & Distribución",
    location: "Pyme con 22 usuarios en Chile",
    initials: "RM"
  },
  {
    id: 'testimonio-2',
    quote: "La modalidad 100% online es increíblemente cómoda. Si un computador se pone lento o falla un programa, abrimos un ticket y el ingeniero se conecta al segundo sin que nadie tenga que dejar de trabajar ni recibir visitas molestas en la oficina.",
    author: "Carolina F.",
    role: "Directora de Operaciones",
    company: "Sector Inmobiliario & Servicios",
    location: "Pyme con 18 usuarios en Chile",
    initials: "CF"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Cómo funciona la atención 100% online y remota?',
    answer: 'Instalamos un agente de asistencia seguro en los computadores de tu empresa. Cuando un usuario tiene un inconveniente, solicita ayuda y nuestro equipo se conecta de forma inmediata con autorización. El 99% de los casos se solucionan en minutos sin requerir traslados.'
  },
  {
    id: 'faq-2',
    question: '¿Sirve si tenemos trabajadores en regiones o haciendo teletrabajo?',
    answer: '¡Es ideal! Al trabajar netamente en línea, entregamos la misma rapidez y calidad de soporte a tus colaboradores en Santiago, Antofagasta, Concepción o trabajando desde sus casas. No dependemos de distancias físicas.'
  },
  {
    id: 'faq-3',
    question: '¿Qué pasa si ocurre una falla física de hardware (ej. falla un disco duro)?',
    answer: 'Nuestros sistemas de monitoreo remoto detectan problemas de hardware de forma preventiva antes de que el equipo muera. Si un componente falla físicamente, coordinamos la garantía o reemplazo rápido con tu proveedor de preferencia o nuestro equipo de respaldo.'
  },
  {
    id: 'faq-4',
    question: '¿Quedo amarrado a ustedes si decido cambiar de proveedor?',
    answer: 'Para nada. Trabajamos sin contratos forzosos ni cláusulas de permanencia. Todas las credenciales cloud, accesos, licencias y respaldos quedan a nombre de tu empresa desde el primer día.'
  },
  {
    id: 'faq-5',
    question: '¿Cómo se realiza el diagnóstico inicial de mis computadores?',
    answer: 'Es 100% remoto y no tiene costo. Te enviamos un enlace seguro para escanear el estado de salud de tus equipos, licencias y velocidad de red en menos de 15 minutos, entregándote un informe claro de inmediato.'
  },
  {
    id: 'faq-6',
    question: '¿Qué diferencia a TechFlow de una agencia o servicio presencial tradicional?',
    answer: 'Eliminamos la burocracia y los tiempos muertos de traslado. Te damos respuesta inmediata en línea por personas reales que conocen tu infraestructura, con monitoreo proactivo para que los problemas no vuelvan a ocurrir.'
  }
];

