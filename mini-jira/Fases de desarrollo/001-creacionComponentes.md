# 001 — Creación de componentes UI

Fecha: 2026-04-29
Proyecto: mini-jira (`mini-jira/src/`)

---

## Resumen

Se construyó la jerarquía completa de componentes UI en tres fases (átomos → moléculas → organismos), usando el prototipo en `Prototype/components/ui.jsx` exclusivamente como referencia visual. Todos los componentes son TypeScript + React, sin copiar código del prototipo. 0 errores de compilación al finalizar.

---

## Fase 1 — Átomos

### `Icon` — `components/Icon.tsx`
SVG inline con 28 íconos nombrados. Único punto de verdad para toda la iconografía del proyecto.

- **Props clave:** `name: IconName`, `size` (default 16), `stroke` (default 1.6)
- **Uso:** `<Icon name="Plus" size={14} />` — hereda color del padre vía `stroke="currentColor"`
- **No tiene CSS propio.** El color se controla desde el elemento padre.

### `Avatar` — `components/Avatar.tsx`
Círculo con iniciales de nombre + apellido. Color estable derivado del nombre con hash (`h * 31 + charCode`), igual al algoritmo del prototipo.

- **Props clave:** `name: string`, `size?: 'sm' | 'md' | 'lg'`
- **CSS:** `.avatar`, `.avatar.c1`–`.c7`, `.avatar.sm`, `.avatar.lg`
- **Uso:** `<Avatar name="Laura Méndez" size="sm" />` → iniciales "LM", color consistente entre renders.

### `AvatarStack` — `components/AvatarStack.tsx`
Fila de `Avatar` solapados. El desbordamiento se muestra como `+N` en gris neutro.

- **Props clave:** `names: string[]`, `size?: 'sm' | 'md'`, `max` (default 3)
- **CSS:** `.avatar-stack` (overlap via `margin-left: -6px`)
- **Uso:** `<AvatarStack names={assigneeNames} size="sm" max={4} />`

### `Badge` — `components/Badge.tsx`
Tag de etiqueta. Sin `color` es neutro (`.tag` base); con `color` hex aplica fondo al 12 % de opacidad.

- **Props clave:** `children: ReactNode`, `color?: string`
- **CSS:** `.tag`
- **Uso:** `<Badge color={tag.color}>{tag.name}</Badge>`

### `StatusChip` — `components/StatusChip.tsx`
Píldora de estado con punto de color a la izquierda.

- **Props clave:** `status: 'todo' | 'progress' | 'done'`
- **CSS:** `.chip`, `.chip.todo/progress/done`, `.dot`
- **Uso:** `<StatusChip status="progress" />` → muestra "En progreso" con punto ámbar.

### `PriorityChip` — `components/PriorityChip.tsx`
Píldora de prioridad con punto de color a la izquierda.

- **Props clave:** `priority: 'high' | 'med' | 'low'`
- **CSS:** `.chip`, `.chip.high/med/low`, `.dot`
- **Uso:** `<PriorityChip priority="high" />` → muestra "Alta" con punto rojo.

### `Btn` — `components/Btn.tsx`
Botón tipado con variantes y tamaños. Extiende `ButtonHTMLAttributes` — acepta `onClick`, `disabled`, `type`, etc. sin redeclararlos.

- **Props clave:** `variant?: 'default' | 'primary' | 'ghost' | 'danger'`, `size?: 'default' | 'sm' | 'icon'`
- **CSS:** `.btn`, `.btn.primary`, `.btn.ghost`, `.btn.danger`, `.btn.sm`, `.btn.icon`
- **Uso:** `<Btn variant="primary"><Icon name="Plus" size={14} /> Nuevo ticket</Btn>`

---

## Fase 2 — Moléculas

### `TicketCard` — `features/tickets/TicketCard.tsx`
Tarjeta Kanban. Layout: `[ID · PriorityChip] / [título] / [tags] / [AvatarStack · comentarios · fecha]`.

- **Props clave:** `ticket: Ticket`, `onClick?: () => void`
- **Resuelve** `assigneeIds → names` y `tagIds → Tag` internamente vía `mock-data`.
- **Átomos usados:** `PriorityChip`, `AvatarStack`, `Badge`, `Icon` (Comment)
- **CSS:** `.card`, `.mono`, `.tag`

### `FilterPill` — `components/FilterPill.tsx`
Control de filtro activo. Anatomía: `[icono] label: valor [▾]`.

- **Props clave:** `icon: ReactNode`, `label: string`, `value: string`, `onClick?: () => void`
- **CSS:** `.chip` (con overrides inline para parecer control interactivo)
- **Uso:** `<FilterPill icon={<Icon name="User" size={12}/>} label="Asignado" value="Laura" />`

### `SearchBar` — `components/SearchBar.tsx`
Input de búsqueda con lupa posicionada. Controlado.

- **Props clave:** `value: string`, `onChange: (v: string) => void`, `width` (default 240), `placeholder`
- **CSS:** `.search`, `.input` (el CSS ya posiciona el SVG y el padding-left)
- **Uso:** `<SearchBar value={search} onChange={setSearch} placeholder="Buscar en títulos…" />`

### `Segmented` — `components/Segmented.tsx`
Toggle de vista (Tablero / Lista / Métricas). Exporta también `SegmentedOption` para tipar el array de opciones.

- **Props clave:** `value: string`, `onChange: (v: string) => void`, `options: SegmentedOption[]`
- **CSS:** `.topbar .nav`, `.topbar .nav button`, `.topbar .nav button.active`
- **Uso:** `<Segmented value={view} onChange={setView} options={VIEW_OPTIONS} />`

### `ProjectCard` — `features/projects/ProjectCard.tsx`
Tile de proyecto en la vista grid. Muestra logo con iniciales, nombre, ID, rol, descripción, miembros y estadísticas.

- **Props clave:** `project: Project`, `memberNames: string[]`, `onClick?: () => void`
- **Color del logo** derivado del `project.id` (paleta de 6 colores, mismo hash que `Avatar`).
- **Átomos usados:** `AvatarStack`, `Icon` (Board)
- **CSS:** `.card`, `.mono`, `.chip`

---

## Fase 3 — Organismos

### `TopBar` — `components/TopBar.tsx`
Barra superior fija. Siempre visible.

- **Props clave:** `breadcrumbs?: string[]`, `currentUser?: string`, `actions?: ReactNode`, `onSearch?: (q: string) => void`
- **Slot `actions`:** recibe `Segmented` + botones específicos de la página (inyectados por cada pantalla).
- **CSS:** `.topbar`, `.brand`, `.brand-mark`, `.crumbs`, `.sep`, `.current`, `.spacer`, `.kbd`
- **Átomos usados:** `Avatar`, `Btn` (ghost icon), `Icon` (Bell)

### `SideBar` — `components/SideBar.tsx`
Panel lateral izquierdo con navegación global, lista de proyectos y footer de usuario.

- **Props clave:** `activeView?: string`, `activeProject?: string`, `projects: SideBarProject[]`, `currentUser: string`, `currentUserRole?: string`
- **`SideBarProject`** exportado: `{ id, name, color, openCount }` — el color lo resuelve el consumidor.
- **CSS:** `.sidebar`, `.group-label`, `.nav-item`, `.nav-item.active`, `.nav-icon`, `.count`
- **Átomos usados:** `Avatar`, `Icon` (Folder, Dashboard, Archive)

### `AppLayout` — `components/AppLayout.tsx`
Shell raíz. Compone `TopBar + SideBar + .content` y pasa `children` al área central.

- **Props clave:** todas las de `TopBar` y `SideBar`, más `children: ReactNode` y `topBarActions?: ReactNode`
- **CSS:** `.app`, `.main`, `.content`
- **Uso:** cada pantalla envuelve su contenido en `<AppLayout ...>{/* page-head + contenido */}</AppLayout>`

---

## Pantalla implementada

### `BoardScreen` — `features/tickets/BoardScreen.tsx`
Primera pantalla real que usa `AppLayout`. Tablero Kanban con tres columnas (Por hacer / En progreso / Listo).

- Búsqueda controlada con `useState` — filtra tickets por título en tiempo real.
- Estado vacío (`EmptyBoard`) cuando la búsqueda no produce resultados.
- Columnas con scroll independiente via `.mj-scroll`.
- Ruta: `/` (configurada en `routes/index.tsx`).

---

## Tokens de diseño

Todos los tokens viven en `src/styles.css` (copiados del prototipo). Los componentes los consumen con `var()` — ningún valor hex aparece en JSX excepto los colores de paleta de avatar/proyecto, que son invariantes de diseño.

| Grupo | Variables relevantes |
|---|---|
| Estado | `--todo`, `--progress`, `--done` + versiones `-soft` |
| Prioridad | `--p-high`, `--p-med`, `--p-low` + versiones `-soft` |
| Acento | `--accent` (#0071e3), `--accent-hover`, `--accent-soft` |
| Superficie | `--bg`, `--surface`, `--surface-2`, `--surface-3` |
| Tipografía | `--font-ui` (Inter), `--font-mono` (JetBrains Mono) |
