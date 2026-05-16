import type { ReactNode } from 'react'

export interface SegmentedOption {
  value: string
  label: string
  icon?: ReactNode
}

interface SegmentedProps {
  value: string
  onChange: (value: string) => void
  options: SegmentedOption[]
}

export function Segmented({ value, onChange, options }: SegmentedProps) {
  return (
    <div className="topbar nav">
      {options.map(opt => (
        <button
          key={opt.value}
          className={value === opt.value ? 'active' : ''}
          onClick={() => onChange(opt.value)}
        >
          {opt.icon}{opt.label}
        </button>
      ))}
    </div>
  )
}
