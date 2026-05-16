import { create } from 'zustand'
import { PROJECTS, TICKETS } from '../../lib/mock-data'
import type { Priority, Ticket } from '../../lib/types'

export interface BoardFilters {
  priority?: Priority
  tagId?: string
  assigneeId?: string
}

interface BoardState {
  /** null = todos los proyectos activos */
  activeProjectId: string | null
  view: string
  tickets: Ticket[]
  setView: (v: string) => void
  setActiveProject: (id: string | null) => void
  addTicket: (ticket: Ticket) => void
}

export const useBoardStore = create<BoardState>()(set => ({
  activeProjectId: null,
  view: 'board',
  tickets: TICKETS,
  setView: (v) => set({ view: v }),
  setActiveProject: (id) => set({ activeProjectId: id }),
  addTicket: (ticket) => set(state => ({ tickets: [...state.tickets, ticket] })),
}))

const ACTIVE_PROJECT_IDS = new Set(
  PROJECTS.filter(p => !p.archivedAt).map(p => p.id)
)

export function selectFilteredTickets(params: {
  tickets: Ticket[]
  activeProjectId: string | null
  search: string
  filters: BoardFilters
}): Ticket[] {
  const { tickets, activeProjectId, search, filters } = params
  return tickets.filter(t => {
    if (t.archivedAt) return false
    if (activeProjectId !== null) {
      if (t.projectId !== activeProjectId) return false
    } else {
      if (!ACTIVE_PROJECT_IDS.has(t.projectId)) return false
    }
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false
    if (filters.priority && t.priority !== filters.priority) return false
    if (filters.tagId && !t.tagIds.includes(filters.tagId)) return false
    if (filters.assigneeId && !t.assigneeIds.includes(filters.assigneeId)) return false
    return true
  })
}
