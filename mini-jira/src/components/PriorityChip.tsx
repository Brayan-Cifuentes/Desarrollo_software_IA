import type { Priority } from '../lib/types'

const LABELS: Record<Priority, string> = {
  high: 'Alta',
  med: 'Media',
  low: 'Baja',
}

interface Props {
  priority: Priority
}

export function PriorityChip({ priority }: Props) {
  return (
    <span className={`chip ${priority}`}>
      <span className={`dot ${priority}`} />
      {LABELS[priority]}
    </span>
  )
}
