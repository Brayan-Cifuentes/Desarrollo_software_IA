import { useEffect, useRef, useState } from 'react'
import { Btn } from '../../components/Btn'
import { Icon } from '../../components/Icon'
import type { Project } from '../../lib/types'

const PROJECT_COLORS = ['#0071e3', '#c68415', '#3d8b7a', '#8a6a9a', '#a85c6b', '#5b6f9a']

function slugify(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((w) => w[0]?.toLowerCase() ?? '')
    .join('')
}

function uniqueId(base: string, existing: string[]): string {
  if (base === '') return ''
  let candidate = base
  let i = 2
  while (existing.includes(candidate)) {
    candidate = `${base}${i++}`
  }
  return candidate
}

interface NewProjectModalProps {
  existingIds: string[]
  onConfirm: (project: Project) => void
  onClose: () => void
}

export function NewProjectModal({ existingIds, onConfirm, onClose }: NewProjectModalProps) {
  const [name, setName]             = useState('')
  const [id, setId]                 = useState('')
  const [idTouched, setIdTouched]   = useState(false)
  const [description, setDescription] = useState('')
  const [colorIndex, setColorIndex] = useState(0)
  const [error, setError]           = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (!idTouched) {
      setId(slugify(name))
    }
  }, [name, idTouched])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) { setError('El nombre es obligatorio.'); return }
    if (!id.trim())   { setError('El identificador es obligatorio.'); return }
    if (existingIds.includes(id.trim())) {
      setError(`El identificador "${id}" ya está en uso.`)
      return
    }

    const project: Project = {
      id:           uniqueId(id.trim(), existingIds),
      name:         name.trim(),
      description:  description.trim(),
      role:         'ADMIN',
      openTickets:  0,
      memberCount:  1,
      lastActivity: 'ahora',
    }

    onConfirm(project)
  }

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
          width: 480,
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
        }}>
          <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.02em' }}>
            Nuevo proyecto
          </div>
          <Btn variant="ghost" size="icon" onClick={onClose} aria-label="Cerrar">
            <Icon name="X" size={16} />
          </Btn>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Color + Nombre */}
            <div className="field">
              <label>Nombre del proyecto</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {/* Color dot preview */}
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--r-sm)', flexShrink: 0,
                  background: `${PROJECT_COLORS[colorIndex]}20`,
                  display: 'grid', placeItems: 'center',
                  color: PROJECT_COLORS[colorIndex],
                  fontWeight: 700, fontSize: 13,
                  border: `1.5px solid ${PROJECT_COLORS[colorIndex]}40`,
                }}>
                  {name ? name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?' : '?'}
                </div>
                <input
                  ref={nameRef}
                  className="input"
                  style={{ flex: 1 }}
                  placeholder="ej. Rediseño Web"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError('') }}
                  maxLength={60}
                />
              </div>
            </div>

            {/* Identificador */}
            <div className="field">
              <label>Identificador <span style={{ color: 'var(--subtle)', fontWeight: 400 }}>(clave corta del proyecto)</span></label>
              <input
                className="input"
                style={{ textTransform: 'lowercase', fontFamily: 'var(--font-mono)', fontSize: 13 }}
                placeholder="ej. rw"
                value={id}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^a-z0-9-]/gi, '').toLowerCase()
                  setId(raw)
                  setIdTouched(true)
                  setError('')
                }}
                maxLength={12}
              />
            </div>

            {/* Descripción */}
            <div className="field">
              <label>Descripción <span style={{ color: 'var(--subtle)', fontWeight: 400 }}>(opcional)</span></label>
              <textarea
                className="textarea"
                placeholder="¿De qué trata este proyecto?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={160}
                rows={3}
              />
            </div>

            {/* Color picker */}
            <div className="field">
              <label>Color</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {PROJECT_COLORS.map((color, i) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setColorIndex(i)}
                    style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: color,
                      border: colorIndex === i ? `2px solid var(--text)` : '2px solid transparent',
                      outline: colorIndex === i ? `2px solid ${color}` : 'none',
                      outlineOffset: 1,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                    aria-label={color}
                  />
                ))}
              </div>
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
          }}>
            <Btn type="button" variant="ghost" onClick={onClose}>Cancelar</Btn>
            <Btn type="submit" variant="primary" disabled={!name.trim()}>
              <Icon name="Plus" size={14} /> Crear proyecto
            </Btn>
          </div>
        </form>
      </div>
    </div>
  )
}
