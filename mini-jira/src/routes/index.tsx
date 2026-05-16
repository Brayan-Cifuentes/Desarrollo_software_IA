import { Routes, Route } from 'react-router-dom'
import { BoardScreen } from '../features/tickets/BoardScreen'
import { ProjectsScreen } from '../features/projects/ProjectsScreen'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/"         element={<BoardScreen />} />
      <Route path="/projects" element={<ProjectsScreen />} />
    </Routes>
  )
}
