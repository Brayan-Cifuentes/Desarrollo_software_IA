export type Status = 'todo' | 'progress' | 'done'
export type Priority = 'high' | 'med' | 'low'
export type Role = 'ADMIN' | 'USER'

export interface User {
  id: string
  name: string
  email: string
  handle: string
}

export interface Project {
  id: string
  name: string
  description: string
  openTickets: number
  memberCount: number
  role: Role
  archivedAt?: string
  lastActivity: string
}

export interface Tag {
  id: string
  name: string
  color: string
}

export interface Ticket {
  id: string
  title: string
  description?: string
  status: Status
  priority: Priority
  projectId: string
  createdBy: string
  assigneeIds: string[]
  tagIds: string[]
  commentCount: number
  createdAt: string
  updatedAt: string
  archivedAt?: string
  lockedBy?: string
}

export interface Comment {
  id: string
  ticketId: string
  userId: string
  body: string
  createdAt: string
  deletedAt?: string
}

export interface AuditLog {
  id: string
  ticketId: string
  field: string
  oldValue: string
  newValue: string
  actorId: string
  timestamp: string
}

export interface TicketLock {
  ticketId: string
  lockedBy: string
  lockedAt: string
  expiresAt: string
}
