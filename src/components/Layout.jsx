import { Outlet } from 'react-router-dom'
import Header from './Header'
import WarningBanner from './WarningBanner'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Header />
      <WarningBanner />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
