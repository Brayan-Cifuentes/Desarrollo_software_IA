import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import type { Status, Ticket } from '../../lib/types'
import { TicketCard } from './TicketCard'

interface KanbanColumnProps {
  label: string
  status: Status
  tickets: Ticket[]
  onAddTicket?: () => void
}

export function KanbanColumn({ label, status, tickets, onAddTicket }: KanbanColumnProps) {
  return (
    <div style={{ flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 6px 10px', fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`dot ${status}`} style={{ width: 8, height: 8 }} />
          {label}
          <span style={{ color: 'var(--muted)', fontWeight: 500, fontSize: 12 }}>{tickets.length}</span>
        </div>
        <Btn variant="ghost" size="icon" style={{ width: 22, height: 22 }} onClick={onAddTicket}>
          <Icon name="Plus" size={13} />
        </Btn>
      </div>
      <div className="mj-scroll" style={{ flex: 1, overflowY: 'auto', padding: '2px 4px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tickets.map(t => <TicketCard key={t.id} ticket={t} />)}
      </div>
    </div>
  )
}
