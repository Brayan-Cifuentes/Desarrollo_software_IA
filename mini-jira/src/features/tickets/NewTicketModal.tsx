import { useEffect, useRef, useState } from 'react'
import { Avatar } from '../../components/Avatar'
import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import { TAGS, USERS } from '../../lib/mock-data'
import type { Priority, Status, Ticket } from '../../lib/types'
import { useProjectsStore } from '../projects/projects.store'

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'high', label: 'Alta',  color: 'var(--p-high)' },
  { value: 'med',  label: 'Media', color: 'var(--p-med)'  },
  { value: 'low',  label: 'Baja',  color: 'var(--p-low)'  },
]

const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: 'todo',     label: 'Por hacer'  },
  { value: 'progress', label: 'En progreso' },
  { value: 'done',     label: 'Listo'      },
]

function generateId(projectId: string, existingIds: string[]): string {
  const prefix = projectId.toUpperCase()
  let n = existingIds.filter(id => id.startsWith(prefix + '-')).length + 1
  let id = `${prefix}-${String(n).padStart(3, '0')}`
  while (existingIds.includes(id)) id = `${prefix}-${String(++n).padStart(3, '0')}`
  return id
}

interface NewTicketModalProps {
  activeProjectId: string | null
  defaultStatus: Status
  existingTicketIds: string[]
  onConfirm: (ticket: Ticket) => void
  onClose: () => void
}

export function NewTicketModal({
  activeProjectId,
  defaultStatus,
  existingTicketIds,
  onConfirm,
  onClose,
}: NewTicketModalProps) {
  const { projects } = useProjectsStore()
  const activeProjects = projects.filter(p => !p.archivedAt)

  const [title, setTitle]           = useState('')
  const [projectId, setProjectId]   = useState(activeProjectId ?? activeProjects[0]?.id ?? '')
  const [priority, setPriority]     = useState<Priority>('med')
  const [status, setStatus]         = useState<Status>(defaultStatus)
  const [assigneeIds, setAssigneeIds] = useState<string[]>([])
  const [tagIds, setTagIds]         = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [error, setError]           = useState('')
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function toggleAssignee(id: string) {
    setAssigneeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  function toggleTag(id: string) {
    setTagIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) { setError('El título es obligatorio.'); return }
    if (!projectId)    { setError('Selecciona un proyecto.'); return }

    const ticket: Ticket = {
      id:           generateId(projectId, existingTicketIds),
      title:        title.trim(),
      description:  description.trim() || undefined,
      status,
      priority,
      projectId,
      createdBy:    'u1',
      assigneeIds,
      tagIds,
      commentCount: 0,
      createdAt:    new Date().toISOString().slice(0, 10),
      updatedAt:    'ahora',
    }
    onConfirm(ticket)
  }

  const isGlobal = activeProjectId === null

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(4px)',
        display: 'grid', placeItems: 'center',
        zIndex: 200,
      }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: 'var(--r-xl)',
          boxShadow: 'var(--shadow-modal)',
          width: 540,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px 16px',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.02em' }}>
            Nuevo ticket
          </div>
          <Btn variant="ghost" size="icon" onClick={onClose} aria-label="Cerrar">
            <Icon name="X" size={16} />
          </Btn>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
        >
          <div
            className="mj-scroll"
            style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}
          >
            {/* Título */}
            <div className="field">
              <label>Título</label>
              <input
                ref={titleRef}
                className="input"
                placeholder="Describe brevemente el ticket…"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setError('') }}
                maxLength={120}
              />
            </div>

            {/* Proyecto — solo en vista global */}
            {isGlobal && (
              <div className="field">
                <label>Proyecto</label>
                <select
                  className="select"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                >
                  {activeProjects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Prioridad + Estado */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="field">
                <label>Prioridad</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  {PRIORITY_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPriority(opt.value)}
                      style={{
                        flex: 1,
                        padding: '6px 4px',
                        borderRadius: 'var(--r-sm)',
                        fontSize: 12, fontWeight: 500,
                        border: priority === opt.value
                          ? `1.5px solid ${opt.color}`
                          : '1px solid var(--border)',
                        background: priority === opt.value ? `${opt.color}15` : 'var(--surface)',
                        color: priority === opt.value ? opt.color : 'var(--muted)',
                        cursor: 'pointer',
                        transition: 'all .12s',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                      }}
                    >
                      <span
                        className="dot"
                        style={{ background: opt.color, width: 6, height: 6 }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label>Estado</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  {STATUS_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatus(opt.value)}
                      style={{
                        flex: 1,
                        padding: '6px 4px',
                        borderRadius: 'var(--r-sm)',
                        fontSize: 12, fontWeight: 500,
                        border: status === opt.value
                          ? '1.5px solid var(--accent)'
                          : '1px solid var(--border)',
                        background: status === opt.value ? 'var(--accent-soft)' : 'var(--surface)',
                        color: status === opt.value ? 'var(--accent)' : 'var(--muted)',
                        cursor: 'pointer',
                        transition: 'all .12s',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Asignados */}
            <div className="field">
              <label>Asignados</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {USERS.map(u => {
                  const selected = assigneeIds.includes(u.id)
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => toggleAssignee(u.id)}
                      title={u.name}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '4px 10px 4px 4px',
                        borderRadius: 'var(--r-pill)',
                        border: selected ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                        background: selected ? 'var(--accent-soft)' : 'var(--surface)',
                        cursor: 'pointer',
                        fontSize: 12, fontWeight: 500,
                        color: selected ? 'var(--accent)' : 'var(--muted)',
                        transition: 'all .12s',
                      }}
                    >
                      <Avatar name={u.name} size="sm" />
                      {u.name.split(' ')[0]}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Etiquetas */}
            <div className="field">
              <label>Etiquetas</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {TAGS.map(tag => {
                  const selected = tagIds.includes(tag.id)
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      onClick={() => toggleTag(tag.id)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 'var(--r-xs)',
                        fontSize: 12, fontWeight: 500,
                        border: selected ? `1.5px solid ${tag.color}` : '1px solid var(--border)',
                        background: selected ? `${tag.color}18` : 'var(--surface)',
                        color: selected ? tag.color : 'var(--muted)',
                        cursor: 'pointer',
                        transition: 'all .12s',
                      }}
                    >
                      {tag.name}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Descripción */}
            <div className="field">
              <label>Descripción <span style={{ color: 'var(--subtle)', fontWeight: 400 }}>(opcional)</span></label>
              <textarea
                className="textarea"
                placeholder="Contexto adicional, pasos para reproducir, criterios de aceptación…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            {error && (
              <div style={{ fontSize: 12, color: 'var(--p-high)', display: 'flex', gap: 5, alignItems: 'center' }}>
                <Icon name="X" size={12} /> {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{
            display: 'flex', justifyContent: 'flex-end', gap: 8,
            padding: '16px 24px 20px',
            borderTop: '1px solid var(--border)',
            flexShrink: 0,
          }}>
            <Btn type="button" variant="ghost" onClick={onClose}>Cancelar</Btn>
            <Btn type="submit" variant="primary" disabled={!title.trim()}>
              <Icon name="Plus" size={14} /> Crear ticket
            </Btn>
          </div>
        </form>
      </div>
    </div>
  )
}
