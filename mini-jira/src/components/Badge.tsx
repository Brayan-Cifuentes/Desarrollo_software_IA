import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: string
}

export function Badge({ children, color }: BadgeProps) {
  const style = color
    ? { background: `${color}1f`, color, borderColor: 'transparent' }
    : undefined
  return (
    <span className="tag" style={style}>
      {children}
    </span>
  )
}
