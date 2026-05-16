import { useQuery } from '@tanstack/react-query'
import { TICKETS } from '../../lib/mock-data'
import type { Ticket } from '../../lib/types'

export function useTickets(projectId: string): { tickets: Ticket[]; isLoading: boolean } {
  const { data = [], isLoading } = useQuery({
    queryKey: ['tickets', projectId],
    queryFn: () => TICKETS.filter(t => t.projectId === projectId && !t.archivedAt),
  })
  return { tickets: data, isLoading }
}
