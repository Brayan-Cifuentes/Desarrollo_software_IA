import type { Ticket } from '../../lib/types'

interface Props {
  ticket: Ticket
}

export function TicketDetail({ ticket }: Props) {
  return (
    <div className="card" style={{ padding: 24 }}>
      <h2 style={{ margin: '0 0 8px', fontWeight: 600 }}>{ticket.title}</h2>
      {ticket.description && <p style={{ color: 'var(--muted)' }}>{ticket.description}</p>}
    </div>
  )
}
