import { createBrowserRouter, Outlet } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { PageTransition } from '@/components/layout/PageTransition'
import { HomePage } from '@/pages/HomePage'
import { DiscoverPage } from '@/pages/DiscoverPage'
import { PostDetailPage } from '@/pages/PostDetailPage'
import { LearnPage } from '@/pages/LearnPage'
import { PlayPage } from '@/pages/PlayPage'
import { AboutPage } from '@/pages/AboutPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export interface NavLink {
  to: string
  label: string
}

export const navLinks: NavLink[] = [
  { to: '/discover', label: 'Discover' },
  { to: '/learn', label: 'Learn' },
  { to: '/play', label: 'Play' },
  { to: '/about', label: 'About' },
]

function RootLayout() {
  return (
    <PageShell>
      <PageTransition>
        <Outlet />
      </PageTransition>
    </PageShell>
  )
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/discover', element: <DiscoverPage /> },
      { path: '/discover/:slug', element: <PostDetailPage /> },
      { path: '/learn', element: <LearnPage /> },
      { path: '/play', element: <PlayPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
