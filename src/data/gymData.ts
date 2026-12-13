export interface GymClass {
  id: string;
  name: string;
  subtitle: string;
  category: 'Fuerza y HIIT' | 'Cardio y Combate' | 'Movilidad';
  duration: string;
  intensity: string;
  coach: string;
  description: string;
  schedules: string[];
  coverImage: string;
  gallery: string[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  popular?: boolean;
  features: {
    label: string;
    included: boolean;
  }[];
}

export interface MemberResult {
  id: string;
  name: string;
  role: string;
  discipline: string;
  metric: string;
  quote: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_ironfit_gym_1797205931877.jpg';
export const BIOMETRIC_ZONE_IMAGE = '/src/assets/images/facility_biometric_zone_1797205931836.jpg';

export const GYM_CLASSES: GymClass[] = [
  {
    id: 'crossfit',
    name: 'Crossfit',
    subtitle: 'Alta intensidad funcional',
    category: 'Fuerza y HIIT',
    duration: '60 min',
    intensity: 'Exigente',
    coach: 'Mateo Mendoza',
    description:
      'Sesiones estructuradas de levantamiento olímpico, gimnasia y acondicionamiento metabólico diseñadas para incrementar potencia, resistencia y capacidad de trabajo.',
    schedules: ['07:00', '12:30', '18:30', '20:00'],
    coverImage: '/src/assets/images/class_crossfit_studio_1797205932777.jpg',
    gallery: [
      '/src/assets/images/class_crossfit_studio_1797205932777.jpg',
      '/src/assets/images/hero_ironfit_gym_1797205931877.jpg',
      '/src/assets/images/facility_biometric_zone_1797205931836.jpg',
    ],
  },
  {
    id: 'yoga',
    name: 'Yoga y Flexibilidad',
    subtitle: 'Mente, movilidad y control',
    category: 'Movilidad',
    duration: '50 min',
    intensity: 'Moderada',
    coach: 'Valeria Paredes',
    description:
      'Flujos de Vinyasa y liberación miofascial enfocados en recuperar el rango articular, estabilizar el core y acelerar la recuperación muscular post-entreno.',
    schedules: ['08:00', '13:00', '19:00'],
    coverImage: '/src/assets/images/class_yoga_studio_1797205932085.jpg',
    gallery: [
      '/src/assets/images/class_yoga_studio_1797205932085.jpg',
      '/src/assets/images/facility_biometric_zone_1797205931836.jpg',
    ],
  },
  {
    id: 'spinning',
    name: 'Spinning',
    subtitle: 'Cardio de precisión por zonas',
    category: 'Cardio y Combate',
    duration: '45 min',
    intensity: 'Alta',
    coach: 'Camila Rojas',
    description:
      'Rodadas en estudio acústico con bicicletas calibradas por vatios, métricas de cadencia en tiempo real y bloques de intervalos aeróbicos y anaeróbicos.',
    schedules: ['06:30', '12:00', '18:00', '19:30'],
    coverImage: '/src/assets/images/class_spinning_studio_1797205932677.jpg',
    gallery: [
      '/src/assets/images/class_spinning_studio_1797205932677.jpg',
      '/src/assets/images/facility_biometric_zone_1797205931836.jpg',
    ],
  },
  {
    id: 'boxeo',
    name: 'Boxeo',
    subtitle: 'Fuerza, técnica y agilidad',
    category: 'Cardio y Combate',
    duration: '55 min',
    intensity: 'Alta',
    coach: 'Diego Navarro',
    description:
      'Combinaciones técnicas de golpeo en saco pesado, trabajo de desplazamiento de pies, reflejos y circuitos de resistencia explosiva del tren superior.',
    schedules: ['07:30', '17:30', '19:00', '20:30'],
    coverImage: '/src/assets/images/class_boxing_studio_1797205933089.jpg',
    gallery: [
      '/src/assets/images/class_boxing_studio_1797205933089.jpg',
      '/src/assets/images/hero_ironfit_gym_1797205931877.jpg',
    ],
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basico',
    name: 'Básico',
    tagline: 'Acceso esencial a sala de fuerza y cardio',
    monthlyPrice: 29,
    annualMonthlyPrice: 23,
    features: [
      { label: 'Acceso completo al área de pesas', included: true },
      { label: 'Casillero estándar incluido', included: true },
      { label: 'Clases grupales ilimitadas', included: false },
      { label: 'Sesiones con entrenador personal', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Entrenamiento integral 24/7 y clases grupales',
    monthlyPrice: 59,
    annualMonthlyPrice: 47,
    popular: true,
    features: [
      { label: 'Acceso total 24/7 con huella biométrica', included: true },
      { label: 'Todas las clases grupales incluidas', included: true },
      { label: 'Casillero VIP y toallas de servicio', included: true },
      { label: '2 sesiones mensuales con entrenador', included: true },
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Acompañamiento 1 a 1, nutrición y recuperación',
    monthlyPrice: 99,
    annualMonthlyPrice: 79,
    features: [
      { label: 'Todo lo incluido en el plan Premium', included: true },
      { label: 'Entrenador personal ilimitado', included: true },
      { label: 'Plan de nutrición deportiva mensual', included: true },
      { label: 'Acceso a zona de recuperación y crioterapia', included: true },
    ],
  },
];

export const MEMBER_RESULTS: MemberResult[] = [
  {
    id: 'res-1',
    name: 'Alejandro Vargas',
    role: 'Arquitecto, 34 años',
    discipline: 'Fuerza y Crossfit',
    metric: '+18 kg en sentadilla · 16 semanas',
    quote:
      'Las máquinas con lectura de velocidad y el seguimiento semanal de mi coach me permitieron corregir técnica y progresar sin lesiones.',
  },
  {
    id: 'res-2',
    name: 'Sofía Morales',
    role: 'Corredora de maratón, 29 años',
    discipline: 'Spinning y Movilidad',
    metric: '-11 min en media maratón · 5 meses',
    quote:
      'Combinar intervalos por vatios en Spinning con sesiones de Yoga a las 7 AM transformó mi capacidad aeróbica y recuperación.',
  },
];
