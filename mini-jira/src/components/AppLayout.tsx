import type { ReactNode } from 'react'
import { SideBar } from './SideBar'
import { TopBar } from './TopBar'
import type { BreadcrumbItem } from './TopBar'
import type { SideBarProject } from './SideBar'

interface AppLayoutProps {
  children: ReactNode
  breadcrumbs?: BreadcrumbItem[]
  currentUser?: string
  currentUserRole?: string
  activeView?: string
  activeProject?: string
  projects: SideBarProject[]
  topBarActions?: ReactNode
  onSearch?: (q: string) => void
  onProjectClick?: (id: string) => void
  onNavClick?: (view: string) => void
}

export function AppLayout({
  children,
  breadcrumbs,
  currentUser = 'Laura Méndez',
  currentUserRole,
  activeView,
  activeProject,
  projects,
  topBarActions,
  onSearch,
  onProjectClick,
  onNavClick,
}: AppLayoutProps) {
  return (
    <div className="app">
      <TopBar
        breadcrumbs={breadcrumbs}
        currentUser={currentUser}
        actions={topBarActions}
        onSearch={onSearch}
      />
      <div className="main">
        <SideBar
          activeView={activeView}
          activeProject={activeProject}
          projects={projects}
          currentUser={currentUser}
          currentUserRole={currentUserRole}
          onProjectClick={onProjectClick}
          onNavClick={onNavClick}
        />
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  )
}
