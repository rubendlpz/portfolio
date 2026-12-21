// Resumen de proyectos que usan las propuestas de identidad. Solo datos verificables.
import { site } from './site';

export const proyectos = [
  {
    id: 'devtree',
    nombre: 'DevTree',
    tipo: 'Aplicación web',
    resumen: 'Una plataforma para reunir tus redes sociales en un solo enlace.',
    detalle: 'Desarrollé el frontend y el backend, y los desplegué por separado.',
    pasos: ['React', 'Express', 'MongoDB'],
    href: '/proyectos/devtree',
    demo: 'https://rlop-devtree.netlify.app/',
    accion: 'Ver caso de estudio',
    imagen: site.shots.devtree,
  },
  {
    id: 'bicicletas',
    nombre: 'Demanda de bicicletas',
    tipo: 'Machine learning',
    resumen: 'Predicción de la demanda de bicicletas por hora.',
    detalle: 'Proyecto en equipo con Leandro Ferreira.',
    pasos: ['Datos por hora', 'Random Forest', 'Optimización PSO'],
    href: 'https://github.com/rubendlpz/bike-sharing-demand-pso',
    demo: '',
    accion: 'Ver repositorio',
    imagen: site.shots.bicicletas,
  },
  {
    id: 'recetas',
    nombre: 'Gestor de recetas',
    tipo: 'En desarrollo',
    resumen: 'Recetas con sus versiones, pasos e ingredientes, y cuánto cuesta prepararlas.',
    detalle: '',
    pasos: ['Next.js', 'Django REST', 'PostgreSQL'],
    href: '',
    demo: '',
    accion: '',
    imagen: site.shots.recetas,
  },
];
