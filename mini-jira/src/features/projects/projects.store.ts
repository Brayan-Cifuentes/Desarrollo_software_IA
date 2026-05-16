import { create } from 'zustand'
import { PROJECTS } from '../../lib/mock-data'
import type { Project } from '../../lib/types'

interface ProjectsState {
  projects: Project[]
  addProject: (project: Project) => void
}

export const useProjectsStore = create<ProjectsState>()((set) => ({
  projects: PROJECTS,
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
}))
