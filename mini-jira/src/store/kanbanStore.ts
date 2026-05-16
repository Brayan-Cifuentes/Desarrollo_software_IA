import { create } from 'zustand'
import { TICKETS } from '../lib/mock-data'
import type { Status, Ticket } from '../lib/types'

// ─── Shape ───────────────────────────────────────────────────────────────────

interface KanbanState {
  /** Flat lookup: ticketId → Ticket. Single source of truth. */
  byId: Record<string, Ticket>
  /** Ordered ticket IDs per column. Arrays drive render order. */
  columns: Record<Status, string[]>
  /** Move a ticket to a different column and update its status in byId. */
  moveTicket: (id: string, newStatus: Status) => void
}

// ─── Seed ────────────────────────────────────────────────────────────────────

function buildInitialState(tickets: Ticket[]): Pick<KanbanState, 'byId' | 'columns'> {
  const byId: Record<string, Ticket> = {}
  const columns: Record<Status, string[]> = { todo: [], progress: [], done: [] }

  for (const t of tickets) {
    byId[t.id] = t
    columns[t.status].push(t.id)
  }

  return { byId, columns }
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useKanbanStore = create<KanbanState>()(set => ({
  ...buildInitialState(TICKETS),

  moveTicket: (id, newStatus) =>
    set(state => {
      const ticket = state.byId[id]
      if (!ticket || ticket.status === newStatus) return state

      const oldStatus = ticket.status
      return {
        byId: {
          ...state.byId,
          [id]: { ...ticket, status: newStatus },
        },
        columns: {
          ...state.columns,
          [oldStatus]: state.columns[oldStatus].filter(tid => tid !== id),
          [newStatus]: [...state.columns[newStatus], id],
        },
      }
    }),
}))

// ─── Selectors ───────────────────────────────────────────────────────────────

/** IDs of tickets in a column, in render order. */
export const selectColumnIds = (status: Status) =>
  (s: KanbanState): string[] => s.columns[status]

/** Count of tickets in a column. */
export const selectColumnCount = (status: Status) =>
  (s: KanbanState): number => s.columns[status].length

/** Single ticket by ID. Component re-renders only when this ticket changes. */
export const selectTicket = (id: string) =>
  (s: KanbanState): Ticket | undefined => s.byId[id]

/** All tickets across columns as a flat array. */
export const selectAllTickets =
  (s: KanbanState): Ticket[] => Object.values(s.byId)

/** Ticket count per column — stable object used for column headers. */
export const selectColumnCounts =
  (s: KanbanState): Record<Status, number> => ({
    todo:     s.columns.todo.length,
    progress: s.columns.progress.length,
    done:     s.columns.done.length,
  })
