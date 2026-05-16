import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/AppLayout'
import { Btn } from '../../components/Btn'
import { FilterDropdown } from '../../components/FilterDropdown'
import { Icon } from '../../components/Icon'
import { SearchBar } from '../../components/SearchBar'
import { Segmented } from '../../components/Segmented'
import { PROJECTS, TAGS, TICKETS, USERS, userById } from '../../lib/mock-data'
import type { SideBarProject } from '../../components/SideBar'
import type { Status } from '../../lib/types'
import { KanbanBoard } from './KanbanBoard'
import { NewTicketModal } from './NewTicketModal'
import { useBoardStore, selectFilteredTickets } from './board.store'
import { useBoardParams } from './useBoardParams'

const PROJECT_COLORS = ['#0071e3', '#c68415', '#3d8b7a', '#8a6a9a', '#a85c6b', '#5b6f9a']
function projectColor(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = ((h * 31) + id.charCodeAt(i)) >>> 0
  return PROJECT_COLORS[h % PROJECT_COLORS.length]
}

const SIDEBAR_PROJECTS: SideBarProject[] = PROJECTS
  .filter(p => !p.archivedAt)
  .map(p => ({
    id: p.id,
    name: p.name,
    color: projectColor(p.id),
    openCount: TICKETS.filter(t => t.projectId === p.id && !t.archivedAt).length,
  }))

const VIEW_OPTIONS = [
  { value: 'board',   label: 'Tablero',  icon: <Icon name="Board"     size={12} style={{ marginRight: 2 }} /> },
  { value: 'list',    label: 'Lista',    icon: <Icon name="List"      size={12} style={{ marginRight: 2 }} /> },
  { value: 'metrics', label: 'Métricas', icon: <Icon name="Dashboard" size={12} style={{ marginRight: 2 }} /> },
]

const PRIORITY_OPTIONS = [
  { value: 'high', label: 'Alta' },
  { value: 'med',  label: 'Media' },
  { value: 'low',  label: 'Baja' },
]

const TAG_OPTIONS      = TAGS.map(t => ({ value: t.id, label: t.name }))
const ASSIGNEE_OPTIONS = USERS.map(u => ({ value: u.id, label: u.name }))
const ACTIVE_USER      = userById('u1')!

export function BoardScreen() {
  const navigate = useNavigate()
  const { activeProjectId, view, setView, setActiveProject, tickets, addTicket } = useBoardStore()
  const { q, priority, tagId, assigneeId, set, clear } = useBoardParams()

  const [showModal, setShowModal]           = useState(false)
  const [defaultStatus, setDefaultStatus]   = useState<Status>('todo')

  const isGlobal      = activeProjectId === null
  const activeProject = PROJECTS.find(p => p.id === activeProjectId) ?? null

  const totalFiltered = selectFilteredTickets({
    tickets,
    activeProjectId,
    search: q,
    filters: { priority, tagId, assigneeId },
  }).length

  const breadcrumbs = isGlobal
    ? [{ label: 'Mini Jira' }, { label: 'Tablero' }]
    : [
        { label: 'Mini Jira' },
        { label: 'Tablero', onClick: () => { setActiveProject(null); clear() } },
        { label: activeProject!.name },
      ]

  function openModal(status: Status = 'todo') {
    setDefaultStatus(status)
    setShowModal(true)
  }

  return (
    <>
      {showModal && (
        <NewTicketModal
          activeProjectId={activeProjectId}
          defaultStatus={defaultStatus}
          existingTicketIds={tickets.map(t => t.id)}
          onConfirm={(ticket) => { addTicket(ticket); setShowModal(false) }}
          onClose={() => setShowModal(false)}
        />
      )}
      <AppLayout
        breadcrumbs={breadcrumbs}
        currentUser={ACTIVE_USER.name}
        currentUserRole={activeProject
          ? `${activeProject.role === 'ADMIN' ? 'Admin' : 'Usuario'} · ${activeProject.name}`
          : undefined
        }
        activeView="board"
        activeProject={activeProjectId ?? undefined}
        projects={SIDEBAR_PROJECTS}
        onProjectClick={id => { setActiveProject(id); clear() }}
        onNavClick={v => {
          if (v === 'board')     { setActiveProject(null); clear() }
          if (v === 'projects')  navigate('/projects')
        }}
      >
        <div className="page-head">
          <div className="head-row">
            <div>
              <h1>{isGlobal ? 'Tablero' : activeProject!.name}</h1>
              <div className="sub" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {isGlobal ? (
                  <span>Vista de todos los proyectos activos</span>
                ) : (
                  <>
                    <span>{activeProject!.description}</span>
                    <span className="chip" style={{ background: '#1d1d1f', color: 'white', border: 'none' }}>
                      {activeProject!.role === 'ADMIN' ? 'Admin' : 'Usuario'}
                    </span>
                  </>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Segmented value={view} onChange={setView} options={VIEW_OPTIONS} />
              <Btn variant="primary" onClick={() => openModal()}>
                <Icon name="Plus" size={14} /> Nuevo ticket
              </Btn>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <SearchBar
              placeholder="Buscar en títulos…"
              value={q}
              onChange={v => set('q', v || undefined)}
              width={240}
            />
            <FilterDropdown
              icon={<Icon name="Clock" size={12} />}
              label="Prioridad"
              value={priority}
              options={PRIORITY_OPTIONS}
              onChange={v => set('priority', v)}
            />
            <FilterDropdown
              icon={<Icon name="User" size={12} />}
              label="Asignado"
              value={assigneeId}
              options={ASSIGNEE_OPTIONS}
              onChange={v => set('assignee', v)}
            />
            <FilterDropdown
              icon={<Icon name="Tag" size={12} />}
              label="Etiqueta"
              value={tagId}
              options={TAG_OPTIONS}
              onChange={v => set('tag', v)}
            />
            <Btn variant="ghost" size="sm" style={{ color: 'var(--muted)' }}>
              <Icon name="Plus" size={12} /> Agregar filtro
            </Btn>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>
              {totalFiltered} resultados
            </div>
          </div>
        </div>

        <KanbanBoard onClearFilters={clear} onAddTicket={openModal} />
      </AppLayout>
    </>
  )
}
