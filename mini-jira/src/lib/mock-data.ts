import type { User, Project, Tag, Ticket } from './types'

export const USERS: User[] = [
  { id: 'u1', name: 'Laura Méndez',   handle: 'laura',   email: 'laura@empresa.com' },
  { id: 'u2', name: 'Carlos Rivas',   handle: 'carlos',  email: 'carlos@empresa.com' },
  { id: 'u3', name: 'Diana Ortiz',    handle: 'diana',   email: 'diana@empresa.com' },
  { id: 'u4', name: 'Marcos Peña',    handle: 'marcos',  email: 'marcos@empresa.com' },
  { id: 'u5', name: 'Ana Solís',      handle: 'ana',     email: 'ana@empresa.com' },
  { id: 'u6', name: 'Roberto Vera',   handle: 'roberto', email: 'roberto@empresa.com' },
  { id: 'u7', name: 'Pedro Quintero', handle: 'pedro',   email: 'pedro@empresa.com' },
]

export const PROJECTS: Project[] = [
  { id: 'p1', name: 'Rediseño Web',         description: 'Renovación visual y de UX del sitio corporativo.',           memberCount: 6, openTickets: 28, role: 'ADMIN', lastActivity: 'hace 4 min' },
  { id: 'p2', name: 'App Móvil Clientes',   description: 'Lanzamiento beta iOS y Android para clientes VIP.',          memberCount: 5, openTickets: 14, role: 'USER',  lastActivity: 'hace 1 h'   },
  { id: 'p3', name: 'Migración a Postgres', description: 'Plan de migración del motor de base de datos.',              memberCount: 4, openTickets: 9,  role: 'ADMIN', lastActivity: 'ayer'        },
  { id: 'p4', name: 'Onboarding RH',        description: 'Flujo de bienvenida y documentación interna.',               memberCount: 3, openTickets: 6,  role: 'USER',  lastActivity: 'hace 3 días' },
  { id: 'p5', name: 'Campaña Q1 2026',      description: 'Comunicación y assets para la campaña de trimestre.',        memberCount: 7, openTickets: 0,  role: 'USER',  lastActivity: '2 mar', archivedAt: '2026-03-02' },
]

export const TAGS: Tag[] = [
  { id: 't1', name: 'bug',      color: '#d92d20' },
  { id: 't2', name: 'feature',  color: '#0071e3' },
  { id: 't3', name: 'research', color: '#8a6a9a' },
  { id: 't4', name: 'diseño',   color: '#3d8b7a' },
  { id: 't5', name: 'frontend', color: '#c68415' },
  { id: 't6', name: 'backend',  color: '#5b6f9a' },
  { id: 't7', name: 'api',      color: '#a85c6b' },
  { id: 't8', name: 'urgente',  color: '#d92d20' },
]

export const TICKETS: Ticket[] = [
  // ── p1 · Rediseño Web ────────────────────────────────────────────────────
  { id: 'T-112', title: 'Rediseñar la página de inicio con nueva hero',                  status: 'progress', priority: 'high', projectId: 'p1', createdBy: 'u1', assigneeIds: ['u1','u2'], tagIds: ['t2','t4'], commentCount: 5, createdAt: '2026-04-20', updatedAt: 'hace 12 min' },
  { id: 'T-118', title: 'Error 500 al subir avatar mayor a 2 MB',                        status: 'todo',     priority: 'high', projectId: 'p1', createdBy: 'u4', assigneeIds: ['u4'],       tagIds: ['t1','t8'], commentCount: 2, createdAt: '2026-04-21', updatedAt: 'hace 1 h' },
  { id: 'T-109', title: 'Entrevistas con 5 clientes sobre el nuevo flujo de pago',       status: 'progress', priority: 'med',  projectId: 'p1', createdBy: 'u5', assigneeIds: ['u5'],       tagIds: ['t3'],      commentCount: 8, createdAt: '2026-04-18', updatedAt: 'hace 3 h' },
  { id: 'T-121', title: 'Corregir contraste de tipografía en modo claro',                status: 'done',     priority: 'low',  projectId: 'p1', createdBy: 'u1', assigneeIds: ['u1'],       tagIds: ['t4','t5'], commentCount: 1, createdAt: '2026-04-17', updatedAt: 'ayer' },
  { id: 'T-104', title: 'Endpoint /projects/:id/metrics devuelve datos inconsistentes',  status: 'todo',     priority: 'high', projectId: 'p1', createdBy: 'u6', assigneeIds: ['u4','u6'],  tagIds: ['t1','t7'], commentCount: 3, createdAt: '2026-04-16', updatedAt: 'hace 2 h' },
  { id: 'T-115', title: 'Documentar el flujo de autenticación con JWT y refresh',        status: 'todo',     priority: 'med',  projectId: 'p1', createdBy: 'u6', assigneeIds: ['u6'],       tagIds: ['t6','t7'], commentCount: 0, createdAt: '2026-04-22', updatedAt: 'hace 5 h' },
  { id: 'T-099', title: 'Agregar selector de idioma en el header',                       status: 'done',     priority: 'low',  projectId: 'p1', createdBy: 'u2', assigneeIds: ['u2'],       tagIds: ['t2','t5'], commentCount: 2, createdAt: '2026-04-10', updatedAt: 'hace 2 días' },
  { id: 'T-123', title: 'Validación de formularios con mensajes en español',             status: 'progress', priority: 'med',  projectId: 'p1', createdBy: 'u2', assigneeIds: ['u2','u3'],  tagIds: ['t5'],      commentCount: 4, createdAt: '2026-04-25', updatedAt: 'hace 25 min' },
  { id: 'T-107', title: 'Optimizar carga del dashboard: queries en 120ms',               status: 'todo',     priority: 'med',  projectId: 'p1', createdBy: 'u4', assigneeIds: ['u4'],       tagIds: ['t6'],      commentCount: 1, createdAt: '2026-04-15', updatedAt: 'hace 40 min' },
  { id: 'T-120', title: 'Redactar copy para el onboarding de nuevos usuarios',           status: 'done',     priority: 'low',  projectId: 'p1', createdBy: 'u5', assigneeIds: ['u5','u7'],  tagIds: ['t4'],      commentCount: 6, createdAt: '2026-04-12', updatedAt: 'hace 3 días' },
  { id: 'T-117', title: 'Revisar accesibilidad WCAG AA en formularios',                  status: 'progress', priority: 'high', projectId: 'p1', createdBy: 'u1', assigneeIds: ['u1'],       tagIds: ['t4','t5'], commentCount: 2, createdAt: '2026-04-24', updatedAt: 'hace 20 min' },
  { id: 'T-124', title: 'Integrar servicio de email Resend para notificaciones',         status: 'todo',     priority: 'med',  projectId: 'p1', createdBy: 'u4', assigneeIds: ['u4'],       tagIds: ['t6','t7'], commentCount: 0, createdAt: '2026-04-26', updatedAt: 'hace 30 min' },

  // ── p2 · App Móvil Clientes ───────────────────────────────────────────────
  { id: 'M-001', title: 'Pantalla de login con biometría en iOS',                        status: 'progress', priority: 'high', projectId: 'p2', createdBy: 'u3', assigneeIds: ['u3'],       tagIds: ['t2','t5'], commentCount: 3, createdAt: '2026-04-22', updatedAt: 'hace 30 min' },
  { id: 'M-002', title: 'Push notifications para recordatorios de pago',                 status: 'todo',     priority: 'high', projectId: 'p2', createdBy: 'u2', assigneeIds: ['u2','u3'],  tagIds: ['t2','t6'], commentCount: 1, createdAt: '2026-04-23', updatedAt: 'hace 2 h' },
  { id: 'M-003', title: 'Crash al rotar pantalla en formulario de registro',             status: 'todo',     priority: 'high', projectId: 'p2', createdBy: 'u7', assigneeIds: ['u7'],       tagIds: ['t1','t8'], commentCount: 5, createdAt: '2026-04-21', updatedAt: 'hace 45 min' },
  { id: 'M-004', title: 'Diseño del tab bar siguiendo guías de HIG',                     status: 'done',     priority: 'med',  projectId: 'p2', createdBy: 'u3', assigneeIds: ['u3'],       tagIds: ['t4'],      commentCount: 2, createdAt: '2026-04-18', updatedAt: 'ayer' },
  { id: 'M-005', title: 'Integrar SDK de analíticas para eventos de conversión',         status: 'progress', priority: 'med',  projectId: 'p2', createdBy: 'u2', assigneeIds: ['u2'],       tagIds: ['t6','t7'], commentCount: 0, createdAt: '2026-04-24', updatedAt: 'hace 1 h' },
  { id: 'M-006', title: 'Tests de rendimiento en Android 10 y 12',                       status: 'todo',     priority: 'low',  projectId: 'p2', createdBy: 'u5', assigneeIds: ['u5'],       tagIds: ['t3'],      commentCount: 0, createdAt: '2026-04-20', updatedAt: 'hace 4 h' },

  // ── p3 · Migración a Postgres ─────────────────────────────────────────────
  { id: 'DB-01', title: 'Auditar queries lentas con EXPLAIN ANALYZE',                    status: 'done',     priority: 'high', projectId: 'p3', createdBy: 'u4', assigneeIds: ['u4','u6'],  tagIds: ['t6','t7'], commentCount: 4, createdAt: '2026-04-15', updatedAt: 'hace 1 día' },
  { id: 'DB-02', title: 'Migración del esquema de usuarios a Prisma',                    status: 'progress', priority: 'high', projectId: 'p3', createdBy: 'u6', assigneeIds: ['u6'],       tagIds: ['t6'],      commentCount: 6, createdAt: '2026-04-19', updatedAt: 'hace 3 h' },
  { id: 'DB-03', title: 'Seed de datos de producción en entorno de staging',             status: 'todo',     priority: 'med',  projectId: 'p3', createdBy: 'u4', assigneeIds: ['u4'],       tagIds: ['t6'],      commentCount: 1, createdAt: '2026-04-22', updatedAt: 'hace 5 h' },
  { id: 'DB-04', title: 'Configurar connection pooling con PgBouncer',                   status: 'todo',     priority: 'med',  projectId: 'p3', createdBy: 'u6', assigneeIds: ['u6'],       tagIds: ['t6','t7'], commentCount: 2, createdAt: '2026-04-23', updatedAt: 'hace 2 h' },
  { id: 'DB-05', title: 'Documentar runbook de rollback ante fallo de migración',        status: 'todo',     priority: 'low',  projectId: 'p3', createdBy: 'u4', assigneeIds: ['u4'],       tagIds: ['t3'],      commentCount: 0, createdAt: '2026-04-25', updatedAt: 'hace 6 h' },

  // ── p4 · Onboarding RH ────────────────────────────────────────────────────
  { id: 'RH-01', title: 'Crear plantilla de bienvenida para nuevos empleados',           status: 'done',     priority: 'med',  projectId: 'p4', createdBy: 'u5', assigneeIds: ['u5'],       tagIds: ['t4'],      commentCount: 3, createdAt: '2026-04-10', updatedAt: 'hace 3 días' },
  { id: 'RH-02', title: 'Formulario de datos bancarios con validación CLABE',            status: 'progress', priority: 'high', projectId: 'p4', createdBy: 'u7', assigneeIds: ['u7'],       tagIds: ['t2','t5'], commentCount: 2, createdAt: '2026-04-20', updatedAt: 'hace 1 h' },
  { id: 'RH-03', title: 'Checklist de documentos para firma digital',                    status: 'todo',     priority: 'med',  projectId: 'p4', createdBy: 'u5', assigneeIds: ['u5','u7'],  tagIds: ['t2'],      commentCount: 1, createdAt: '2026-04-22', updatedAt: 'hace 4 h' },
  { id: 'RH-04', title: 'Envío automático de credenciales de acceso por email',          status: 'todo',     priority: 'low',  projectId: 'p4', createdBy: 'u7', assigneeIds: ['u7'],       tagIds: ['t6','t7'], commentCount: 0, createdAt: '2026-04-24', updatedAt: 'hace 2 h' },
]

export function userById(id: string): User | undefined {
  return USERS.find(u => u.id === id)
}

export function tagById(id: string): Tag | undefined {
  return TAGS.find(t => t.id === id)
}
