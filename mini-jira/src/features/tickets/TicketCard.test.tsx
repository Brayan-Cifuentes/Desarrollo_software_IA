import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TicketCard } from './TicketCard'
import type { Ticket } from '../../lib/types'

const testTicket: Ticket = {
  id: 'T-001',
  title: 'Test ticket',
  status: 'todo',
  priority: 'high',
  projectId: 'p1',
  createdBy: 'u1',
  assigneeIds: ['u1'],
  tagIds: ['t1'],
  commentCount: 0,
  createdAt: '2026-04-01',
  updatedAt: 'hace 1 h',
}

const qc = new QueryClient()

describe('TicketCard', () => {
  it('renders ticket title', () => {
    render(
      <QueryClientProvider client={qc}>
        <TicketCard ticket={testTicket} />
      </QueryClientProvider>
    )
    expect(screen.getByText('Test ticket')).toBeTruthy()
  })
})
