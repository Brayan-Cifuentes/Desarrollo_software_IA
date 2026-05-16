import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import type { Status } from '../../lib/types'
import { KanbanColumn } from './KanbanColumn'
import { useBoardStore, selectFilteredTickets } from './board.store'
import { useBoardParams } from './useBoardParams'

const COLUMNS: { key: Status; label: string }[] = [
  { key: 'todo',     label: 'Por hacer' },
  { key: 'progress', label: 'En progreso' },
  { key: 'done',     label: 'Listo' },
]

interface KanbanBoardProps {
  onClearFilters: () => void
  onAddTicket: (status: Status) => void
}

export function KanbanBoard({ onClearFilters, onAddTicket }: KanbanBoardProps) {
  const { activeProjectId, tickets: allTickets } = useBoardStore()
  const { q, priority, tagId, assigneeId } = useBoardParams()

  const tickets = selectFilteredTickets({
    tickets: allTickets,
    activeProjectId,
    search: q,
    filters: { priority, tagId, assigneeId },
  })

  if (tickets.length === 0) {
    return (
      <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 24 }}>
        <div style={{ textAlign: 'center', maxWidth: 320 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14, background: 'var(--surface-2)',
            display: 'grid', placeItems: 'center', margin: '0 auto 14px', color: 'var(--muted)',
          }}>
            <Icon name="Search" size={20} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em' }}>
            No se encontraron tickets con estos filtros
          </div>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
            Prueba limpiar la búsqueda o eliminar uno de los filtros aplicados.
          </div>
          <Btn style={{ marginTop: 14 }} onClick={onClearFilters}>Limpiar filtros</Btn>
        </div>
      </div>
    )
  }

  return (
    <div className="mj-scroll" style={{ flex: 1, overflow: 'hidden', padding: '20px', display: 'flex', gap: 16 }}>
      {COLUMNS.map(col => (
        <KanbanColumn
          key={col.key}
          status={col.key}
          label={col.label}
          tickets={tickets.filter(t => t.status === col.key)}
          onAddTicket={() => onAddTicket(col.key)}
        />
      ))}
    </div>
  )
}
