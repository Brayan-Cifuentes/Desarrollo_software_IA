import { AvatarStack } from '../../components/AvatarStack'
import { Icon } from '../../components/Icon'
import { PriorityChip } from '../../components/PriorityChip'
import { userById, tagById } from '../../lib/mock-data'
import type { Ticket } from '../../lib/types'

interface Props {
  ticket: Ticket
  onClick?: () => void
}

export function TicketCard({ ticket, onClick }: Props) {
  const assigneeNames = ticket.assigneeIds
    .map(id => userById(id)?.name)
    .filter((n): n is string => n !== undefined)

  const tags = ticket.tagIds
    .map(id => tagById(id))
    .filter((t): t is NonNullable<typeof t> => t !== undefined)

  return (
    <div
      className="card"
      style={{ padding: '12px 12px 10px', display: 'flex', flexDirection: 'column', gap: 10, cursor: 'pointer' }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="mono" style={{ fontSize: 10.5 }}>{ticket.id}</span>
        <PriorityChip priority={ticket.priority} />
      </div>

      <div style={{ fontSize: 13.5, lineHeight: 1.4, fontWeight: 500, letterSpacing: '-0.01em' }}>
        {ticket.title}
      </div>

      {tags.length > 0 && (
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {tags.map(tag => (
            <span
              key={tag.id}
              className="tag"
              style={{ background: `${tag.color}12`, color: tag.color, borderColor: 'transparent' }}
            >
              {tag.name}
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
        <AvatarStack names={assigneeNames} size="sm" />
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, fontSize: 11.5, color: 'var(--muted)' }}>
          {ticket.commentCount > 0 && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <Icon name="Comment" size={11} />
              {ticket.commentCount}
            </span>
          )}
          <span>{ticket.updatedAt}</span>
        </div>
      </div>
    </div>
  )
}
