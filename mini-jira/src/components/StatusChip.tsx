import type { Status } from '../lib/types'

const LABELS: Record<Status, string> = {
  todo: 'Por hacer',
  progress: 'En progreso',
  done: 'Listo',
}

interface Props {
  status: Status
}

export function StatusChip({ status }: Props) {
  return (
    <span className={`chip ${status}`}>
      <span className={`dot ${status}`} />
      {LABELS[status]}
    </span>
  )
}
