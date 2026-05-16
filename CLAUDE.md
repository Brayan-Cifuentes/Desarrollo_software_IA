# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repository Is

**Mini Jira** — herramienta interna de gestión de tickets para equipos de ~10 personas. Este repositorio actualmente contiene únicamente specs, ADR, prototipo UI y plan de pruebas. La implementación aún no existe.

Specs de referencia obligatoria antes de tocar cualquier feature:
- `Base-Specs/specs.md` — PRD completo (reglas de negocio, out-of-scope, stack)
- `Base-Specs/architecture.md` — modelo C4 y decisiones de diseño
- `Specs-MiniJira/compact-backlog.md` — historias priorizadas y reglas críticas
- `Base-Specs/TestPlan.md` — casos de prueba y edge cases que bloquean release

---

## Monorepo Structure

```
mini-jira/
├── apps/
│   ├── web/              # React 18 + TypeScript + Vite
│   └── api/              # Node.js + TypeScript + Express
├── packages/
│   ├── db/               # Prisma schema + migrations
│   └── types/            # DTOs y tipos compartidos entre web y api
├── docker-compose.yml    # PostgreSQL local
└── turbo.json
```

`packages/types` es la fuente de verdad de los contratos API — los tipos se definen aquí y se consumen tanto en `apps/web` como en `apps/api`. Nunca duplicar tipos entre apps.

---

## Development Commands

```bash
# Requisito: Docker Desktop corriendo
docker compose up -d                        # Levanta PostgreSQL local

# Desde la raíz (Turborepo)
pnpm install                                # Instalar todas las dependencias
pnpm dev                                    # Arranca web + api en paralelo
pnpm build                                  # Build de todas las apps
pnpm lint                                   # ESLint en todo el monorepo
pnpm test                                   # Vitest unitarios en todas las apps

# Solo backend (apps/api)
cd apps/api
pnpm prisma migrate dev                     # Aplicar migraciones
pnpm prisma migrate dev --name <nombre>     # Nueva migración
pnpm prisma db seed                         # Seed de datos de prueba
pnpm test:integration                       # Supertest contra PostgreSQL real

# Solo frontend (apps/web)
cd apps/web
pnpm dev                                    # Vite dev server
pnpm test                                   # Vitest unitarios

# E2E
cd apps/web
pnpm playwright test                        # Todos los tests E2E
pnpm playwright test --grep "TC-302"        # Un test específico
```

Variable de entorno requerida en `apps/api/.env`:
```
DATABASE_URL=postgresql://...
JWT_SECRET=...
LOCK_TIMEOUT_MINUTES=15        # Configurable sin redeploy
RESEND_API_KEY=...
```

---

## Frontend — apps/web

### Estructura de carpetas

```
apps/web/src/
├── features/
│   ├── tickets/
│   │   ├── TicketCard.tsx
│   │   ├── TicketCard.test.tsx
│   │   ├── TicketDetail.tsx
│   │   ├── useTickets.ts          # React Query hooks de la feature
│   │   └── tickets.types.ts       # Tipos locales (importa de packages/types)
│   ├── projects/
│   ├── auth/
│   ├── dashboard/
│   └── comments/
├── components/                    # Componentes compartidos (no son de una sola feature)
│   ├── StatusChip.tsx
│   ├── PriorityChip.tsx
│   └── Avatar.tsx
├── lib/
│   ├── api.ts                     # Cliente HTTP centralizado
│   └── queryClient.ts             # Instancia de React Query
├── routes/                        # React Router v6
└── globals.css                    # Tokens de diseño (ver sección CSS)
```

### Convenciones de componentes

- Un componente por archivo. El nombre del archivo = nombre del componente (`TicketCard.tsx` exporta `TicketCard`).
- Tests co-ubicados: `Foo.test.tsx` vive al lado de `Foo.tsx`.
- Los hooks de React Query de una feature viven en `use<Feature>.ts` dentro de la carpeta de la feature, no en un `hooks/` global.
- Barrel exports (`index.ts`) solo en `features/*` para exponer la API pública de la feature. Los componentes internos no se re-exportan.
- shadcn/ui provee los primitivos (Button, Input, Dialog, etc.). Los componentes de dominio (TicketCard, StatusChip) viven en `features/` o `components/` y consumen los primitivos de shadcn.

### React Query

```typescript
// Query key convention: [entidad, scope, filtros]
queryKey: ['tickets', projectId]
queryKey: ['tickets', projectId, { status, priority }]
queryKey: ['ticket', ticketId]
queryKey: ['projects']
```

Invalidar siempre el queryKey afectado tras una mutación. No usar `refetchQueries` global.

---

## CSS y Tokens de Diseño

Los tokens del prototipo (`Prototype/styles.css`) se copian íntegros a `apps/web/src/globals.css` como CSS custom properties. **No se mapean a Tailwind config.** Tailwind se usa para layout, spacing y utilidades; los tokens de diseño se consumen con `var()` directamente o en clases CSS.

### Tokens disponibles en `:root`

| Grupo | Variables |
|---|---|
| Fondos | `--bg`, `--surface`, `--surface-2`, `--surface-3` |
| Bordes | `--border`, `--border-strong` |
| Texto | `--text`, `--muted`, `--subtle` |
| Acento | `--accent` (#0071e3), `--accent-hover`, `--accent-soft` |
| Estado tickets | `--todo` / `--todo-soft`, `--progress` / `--progress-soft`, `--done` / `--done-soft` |
| Prioridad | `--p-high` / `--p-high-soft`, `--p-med` / `--p-med-soft`, `--p-low` / `--p-low-soft` |
| Sombras | `--shadow-1`, `--shadow-2`, `--shadow-3`, `--shadow-modal` |
| Radios | `--r-xs` (6px), `--r-sm` (8px), `--r-md` (12px), `--r-lg` (16px), `--r-xl` (20px), `--r-pill` (999px) |
| Tipografía | `--font-ui` (Inter), `--font-mono` (JetBrains Mono) |

### Reglas de uso de tokens

- Los colores de estado (`--todo`, `--progress`, `--done`) y prioridad (`--p-high`, etc.) deben usarse **siempre** para sus entidades correspondientes. No sustituir con grises genéricos de Tailwind.
- Usar siempre `--font-ui` para texto de interfaz. Nunca hardcodear `font-family`.
- Los valores hex `#0071e3`, `#d92d20`, etc. no deben aparecer en JSX/CSS fuera de `globals.css`. Si se necesita un color nuevo, añadir un token.
- Las clases `.chip`, `.btn`, `.tag`, `.avatar` y `.dot` del prototipo son la referencia visual canónica. Los componentes shadcn deben sobreescribirse para que su output visual coincida con esas clases.

---

## Backend — apps/api

### Estructura de carpetas

```
apps/api/src/
├── routes/                # Express routers por dominio
│   ├── auth.ts
│   ├── tickets.ts
│   ├── projects.ts
│   └── comments.ts
├── middleware/
│   ├── auth.ts            # Verifica JWT, adjunta user al request
│   └── requireRole.ts     # Verifica rol ADMIN|USER en el proyecto
├── services/              # Lógica de negocio (sin Express, testeables)
│   ├── ticketService.ts
│   └── lockService.ts
└── lib/
    └── prisma.ts          # Singleton de PrismaClient
```

### Reglas críticas de implementación

**Pessimistic Lock** — El endpoint `POST /tickets/:id/lock` debe ser idempotente: si el solicitante ya posee el lock, retornar 200 con el lock existente. Ver edge case EC-MVP-01 en `Base-Specs/TestPlan.md`.

**AuditLog** — Todo cambio de `status` en un Ticket debe escribir un registro en `AuditLog` dentro de la misma transacción Prisma. `actor_id` tiene constraint `NOT NULL` a nivel de base de datos.

**`created_by` y `actor_id`** — Extraer `user_id` del JWT dentro del handler, no del objeto `request` mutable, para evitar race conditions bajo carga concurrente (ver EC-MVP-02 en `Base-Specs/TestPlan.md`).

**Soft delete universal** — Nunca ejecutar `DELETE` en `Ticket` o `Project`. Usar `archived_at = now()`. Los endpoints de listado excluyen registros con `archived_at != null` salvo que el request incluya `?archived=true`.

**RBAC por proyecto** — Cada endpoint de ticket/proyecto debe resolver el rol del caller en *ese* proyecto específico consultando `ProjectMember`. El JWT solo contiene `user_id`.

---

## Testing

La pirámide de testing es: **Vitest (unit) → Supertest + PostgreSQL real (integration) → Playwright (E2E)**.

**Las pruebas de integración usan PostgreSQL real, no mocks de BD.** Esta es una regla fija documentada en `Base-Specs/TestPlan.md §2`.

### Seed de datos de prueba

Definido en `Base-Specs/TestPlan.md §5`. Los tests de integración asumen estos usuarios y proyectos disponibles tras correr `pnpm prisma db seed`.

| Usuario | Rol | Proyecto |
|---|---|---|
| admin@test.com | ADMIN | P1 (Plataforma Core) |
| user@test.com | USER | P1 |
| ana@test.com | ADMIN en P1, USER en P2 | P1, P2 |
| maria@test.com | USER | P1 |
| carlos@test.com | USER | P1 |

### Edge cases que bloquean release

Antes de dar por listo cualquier feature de locking o concurrencia, verificar:
- **EC-MVP-01** (score 9, bloquea release): lock endpoint idempotente ante fallo de red — `Base-Specs/TestPlan.md §9`
- **TC-207** (score 6): race condition en cambio de estado sin lock → HTTP 409
- **TC-306** (score 6): lock huérfano por cierre abrupto de navegador → expiración automática

---

## Decisiones de Arquitectura (ADR-001)

Se eligió **Supabase** sobre Firebase. Motivo: el modelo de datos es relacional (9 entidades con FK). Prisma, transacciones atómicas y `SELECT FOR UPDATE` son incompatibles con Firestore. Ver `Base-Specs/adr.md` para el análisis completo.

- Desarrollo local: Docker Compose con imagen oficial de PostgreSQL.
- Staging/producción: Supabase (PostgreSQL estándar; cambiar `DATABASE_URL` para migrar).
- Auth propia: JWT + bcrypt. No se usa Supabase Auth para evitar acoplamiento.

