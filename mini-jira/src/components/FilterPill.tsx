import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface FilterPillProps {
  icon: ReactNode
  label: string
  value?: string
  onRemove?: () => void
  onClick?: () => void
}

export function FilterPill({ icon, label, value, onRemove, onClick }: FilterPillProps) {
  const isActive = value !== undefined

  return (
    <div
      className="chip"
      style={{
        background:   isActive ? 'var(--accent-soft)' : 'var(--surface)',
        border:       isActive ? '1px solid var(--accent)' : '1px solid var(--border)',
        color:        isActive ? 'var(--accent)' : 'var(--text)',
        padding:      '4px 10px',
        cursor:       'pointer',
        gap:          6,
        fontSize:     12,
        fontWeight:   500,
      }}
      onClick={onClick}
    >
      <span style={{ color: isActive ? 'var(--accent)' : 'var(--muted)', display: 'inline-flex' }}>{icon}</span>
      <span style={{ color: isActive ? 'var(--accent)' : 'var(--muted)' }}>{label}:</span>
      {isActive
        ? <>
            <span>{value}</span>
            <Icon
              name="X"
              size={11}
              style={{ color: 'var(--accent)', cursor: 'pointer' }}
              onClick={e => { e.stopPropagation(); onRemove?.() }}
            />
          </>
        : <Icon name="ChevDown" size={11} style={{ color: 'var(--muted)' }} />
      }
    </div>
  )
}
