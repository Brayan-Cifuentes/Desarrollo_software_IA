import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/AppLayout'
import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import { SearchBar } from '../../components/SearchBar'
import { Segmented } from '../../components/Segmented'
import { USERS } from '../../lib/mock-data'
import type { SideBarProject } from '../../components/SideBar'
import { useBoardStore } from '../tickets/board.store'
import { NewProjectCard } from './NewProjectCard'
import { NewProjectModal } from './NewProjectModal'
import { ProjectCard } from './ProjectCard'
import { useProjectsStore } from './projects.store'

const PROJECT_COLORS = ['#0071e3', '#c68415', '#3d8b7a', '#8a6a9a', '#a85c6b', '#5b6f9a']
function projectColor(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = ((h * 31) + id.charCodeAt(i)) >>> 0
  return PROJECT_COLORS[h % PROJECT_COLORS.length]
}

const VIEW_OPTIONS = [
  { value: 'active',   label: 'Activos'    },
  { value: 'archived', label: 'Archivados' },
]

export function ProjectsScreen() {
  const [search, setSearch]     = useState('')
  const [view, setView]         = useState('active')
  const [showModal, setShowModal] = useState(false)
  const navigate                = useNavigate()
  const setActiveProject        = useBoardStore(s => s.setActiveProject)
  const { projects, addProject } = useProjectsStore()

  const sidebarProjects: SideBarProject[] = projects
    .filter(p => !p.archivedAt)
    .map(p => ({ id: p.id, name: p.name, color: projectColor(p.id), openCount: p.openTickets }))

  const filtered = projects.filter(p => {
    const archived = !!p.archivedAt
    if (view === 'active'   &&  archived) return false
    if (view === 'archived' && !archived) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function openBoard(projectId: string) {
    setActiveProject(projectId)
    navigate('/')
  }

  function goToGlobalBoard() {
    setActiveProject(null)
    navigate('/')
  }

  return (
    <>
    {showModal && (
      <NewProjectModal
        existingIds={projects.map(p => p.id)}
        onConfirm={(p) => { addProject(p); setShowModal(false) }}
        onClose={() => setShowModal(false)}
      />
    )}
    <AppLayout
      breadcrumbs={[
        { label: 'Espacio de trabajo' },
        { label: 'Proyectos' },
      ]}
      activeView="projects"
      projects={sidebarProjects}
      onProjectClick={openBoard}
      onNavClick={v => v !== 'projects' && navigate('/')}
    >
      <div className="page-head">
        <div className="head-row">
          <div>
            <h1>Proyectos</h1>
            <div className="sub">
              {filtered.length} proyecto{filtered.length !== 1 ? 's' : ''}{' '}
              {view === 'active' ? 'activos' : 'archivados'}
              {view === 'active' && ' · puedes ser Admin en unos y Usuario en otros'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Segmented value={view} onChange={setView} options={VIEW_OPTIONS} />
            <SearchBar
              placeholder="Buscar proyectos"
              value={search}
              onChange={setSearch}
              width={220}
            />
            <Btn variant="primary" onClick={() => setShowModal(true)}>
              <Icon name="Plus" size={14} /> Nuevo proyecto
            </Btn>
          </div>
        </div>
      </div>

      <div
        className="mj-scroll"
        style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}
      >
        {filtered.length === 0 ? (
          <EmptyProjects search={search} onClear={() => setSearch('')} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 16,
          }}>
            {filtered.map(p => (
              <ProjectCard
                key={p.id}
                project={p}
                memberNames={USERS.slice(0, p.memberCount).map(u => u.name)}
                onClick={() => openBoard(p.id)}
                onViewBoard={goToGlobalBoard}
              />
            ))}
            {view === 'active' && <NewProjectCard />}
          </div>
        )}
      </div>
    </AppLayout>
    </>
  )
}

function EmptyProjects({ search, onClear }: { search: string; onClear: () => void }) {
  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 48 }}>
      <div style={{ textAlign: 'center', maxWidth: 300 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14, background: 'var(--surface-2)',
          display: 'grid', placeItems: 'center', margin: '0 auto 14px', color: 'var(--muted)',
        }}>
          <Icon name="Folder" size={20} />
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em' }}>
          {search ? 'Sin resultados' : 'No hay proyectos archivados'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
          {search
            ? `Ningún proyecto coincide con "${search}".`
            : 'Los proyectos archivados aparecerán aquí.'}
        </div>
        {search && (
          <Btn style={{ marginTop: 14 }} onClick={onClear}>Limpiar búsqueda</Btn>
        )}
      </div>
    </div>
  )
}
