import { useEffect, useRef, useState, type ReactNode } from 'react'
import { FilterPill } from './FilterPill'
import { Icon } from './Icon'

interface Option {
  value: string
  label: string
}

interface FilterDropdownProps {
  icon: ReactNode
  label: string
  value: string | undefined
  options: Option[]
  onChange: (value: string | undefined) => void
}

export function FilterDropdown({ icon, label, value, options, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  const displayLabel = value
    ? options.find(o => o.value === value)?.label ?? value
    : undefined

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <FilterPill
        icon={icon}
        label={label}
        value={displayLabel}
        onClick={() => setOpen(v => !v)}
        onRemove={() => { onChange(undefined); setOpen(false) }}
      />

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 50,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-3)',
          minWidth: 160, padding: '4px 0', overflow: 'hidden',
        }}>
          {options.map(opt => {
            const active = opt.value === value
            return (
              <div
                key={opt.value}
                onClick={() => { onChange(active ? undefined : opt.value); setOpen(false) }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '7px 12px', fontSize: 13, cursor: 'pointer',
                  color: active ? 'var(--accent)' : 'var(--text)',
                  background: active ? 'var(--accent-soft)' : 'transparent',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLDivElement).style.background = 'var(--surface-2)' }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}
              >
                {opt.label}
                {active && <Icon name="Check" size={13} />}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
