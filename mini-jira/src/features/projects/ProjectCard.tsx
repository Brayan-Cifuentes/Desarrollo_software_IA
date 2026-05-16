import { AvatarStack } from '../../components/AvatarStack'
import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import type { Project } from '../../lib/types'

const PROJECT_COLORS = ['#0071e3', '#c68415', '#3d8b7a', '#8a6a9a', '#a85c6b', '#5b6f9a']

function projectColor(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = ((h * 31) + id.charCodeAt(i)) >>> 0
  return PROJECT_COLORS[h % PROJECT_COLORS.length]
}

function logoInitials(name: string): string {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

interface ProjectCardProps {
  project: Project
  memberNames: string[]
  onClick?: () => void
  onViewBoard?: () => void
}

export function ProjectCard({ project, memberNames, onClick, onViewBoard }: ProjectCardProps) {
  const color = projectColor(project.id)

  return (
    <div
      className="card"
      style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14, cursor: 'pointer' }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: `${color}14`, color,
            display: 'grid', placeItems: 'center',
            fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em',
          }}>
            {logoInitials(project.name)}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>{project.name}</div>
            <div className="mono" style={{ fontSize: 10.5 }}>{project.id.toUpperCase()}</div>
          </div>
        </div>
        <span className="chip" style={{
          background: project.role === 'ADMIN' ? '#1d1d1f' : 'var(--surface-2)',
          color: project.role === 'ADMIN' ? 'white' : 'var(--muted)',
          border: 'none', fontSize: 10.5,
          textTransform: 'uppercase', letterSpacing: '0.05em',
        }}>
          {project.role === 'ADMIN' ? 'Admin' : 'Usuario'}
        </span>
      </div>

      <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5, minHeight: 40 }}>
        {project.description}
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        paddingTop: 14, borderTop: '1px solid var(--border)',
      }}>
        <AvatarStack names={memberNames} size="sm" max={4} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'var(--muted)' }}>
          <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
            <Icon name="Board" size={12} /> {project.openTickets} abiertos
          </span>
          <span>·</span>
          <span>{project.lastActivity}</span>
        </div>
        <Btn
          variant="ghost"
          size="sm"
          style={{ marginLeft: 'auto', color: 'var(--accent)', gap: 4 }}
          onClick={e => { e.stopPropagation(); onViewBoard?.() }}
        >
          Ver tablero <Icon name="ArrowRight" size={13} />
        </Btn>
      </div>
    </div>
  )
}
