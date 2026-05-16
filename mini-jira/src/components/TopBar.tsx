import type { ReactNode } from 'react'
import { Avatar } from './Avatar'
import { Btn } from './Btn'
import { Icon } from './Icon'

export interface BreadcrumbItem {
  label: string
  onClick?: () => void
}

interface TopBarProps {
  breadcrumbs?: BreadcrumbItem[]
  currentUser?: string
  onSearch?: (q: string) => void
  actions?: ReactNode
}

export function TopBar({ breadcrumbs, currentUser = 'Laura Méndez', onSearch, actions }: TopBarProps) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark">m</div>
        MiniJira
      </div>

      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="crumbs">
          {breadcrumbs.map((crumb, i) => {
            const isLast = i === breadcrumbs.length - 1
            return (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {i > 0 && <span className="sep">/</span>}
                <span
                  className={isLast ? 'current' : ''}
                  style={crumb.onClick ? { cursor: 'pointer' } : undefined}
                  onClick={crumb.onClick}
                >
                  {crumb.label}
                </span>
              </span>
            )
          })}
        </div>
      )}

      <div className="spacer" />

      {actions}

      <div className="search">
        <Icon name="Search" size={14} />
        <input
          className="input"
          placeholder="Buscar tickets, proyectos…"
          style={{ width: 260 }}
          onChange={e => onSearch?.(e.target.value)}
        />
        <span className="kbd" style={{ position: 'absolute', right: 8 }}>⌘K</span>
      </div>

      <Btn variant="ghost" size="icon" title="Notificaciones">
        <Icon name="Bell" size={15} />
      </Btn>

      <Avatar name={currentUser} />
    </div>
  )
}
