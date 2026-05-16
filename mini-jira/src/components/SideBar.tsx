import { Avatar } from './Avatar'
import { Icon } from './Icon'

export interface SideBarProject {
  id: string
  name: string
  color: string
  openCount: number
}

interface SideBarProps {
  activeView?: string
  activeProject?: string
  projects: SideBarProject[]
  currentUser: string
  currentUserRole?: string
  onProjectClick?: (id: string) => void
  onNavClick?: (view: string) => void
}

export function SideBar({
  activeView,
  activeProject,
  projects,
  currentUser,
  currentUserRole,
  onProjectClick,
  onNavClick,
}: SideBarProps) {
  return (
    <div className="sidebar" style={{ overflow: 'hidden', gap: 0, padding: 0 }}>
      {/* Scrollable nav area */}
      <div className="mj-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px 10px 8px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div className="group-label">Espacio</div>
          <div
            className={`nav-item ${activeView === 'board' ? 'active' : ''}`}
            onClick={() => onNavClick?.('board')}
          >
            <span className="nav-icon"><Icon name="Board" size={15} /></span>
            Tablero
          </div>
          <div
            className={`nav-item ${activeView === 'projects' ? 'active' : ''}`}
            onClick={() => onNavClick?.('projects')}
          >
            <span className="nav-icon"><Icon name="Folder" size={15} /></span>
            Proyectos
          </div>
          <div
            className={`nav-item ${activeView === 'metrics' ? 'active' : ''}`}
            onClick={() => onNavClick?.('metrics')}
          >
            <span className="nav-icon"><Icon name="Dashboard" size={15} /></span>
            Métricas
          </div>
        </div>

        <div>
          <div className="group-label">Proyectos</div>
          {projects.map(p => (
            <div
              key={p.id}
              className={`nav-item ${activeProject === p.id ? 'active' : ''}`}
              onClick={() => onProjectClick?.(p.id)}
            >
              <span
                className="nav-icon"
                style={{ width: 10, height: 10, borderRadius: 3, background: p.color, display: 'block' }}
              />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {p.name}
              </span>
              <span className="count">{p.openCount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed footer — always visible at the bottom */}
      <div style={{
        flexShrink: 0,
        padding: 10,
        fontSize: 11,
        color: 'var(--subtle)',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={currentUser} size="sm" />
          <div>
            <div style={{ color: 'var(--text)', fontWeight: 500, fontSize: 12 }}>{currentUser}</div>
            {currentUserRole && <div>{currentUserRole}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
