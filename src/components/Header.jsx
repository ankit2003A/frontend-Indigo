import { NavLink, Link } from 'react-router-dom'
import { FolderOpen, Compass, TrendingUp, LogOut, Plane } from 'lucide-react'

export default function Header() {
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#1E3A8A] bg-[#EEF2FF]'
        : 'text-gray-600 hover:text-[#1E3A8A] hover:bg-gray-50'
    }`

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link to="/projects" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-semibold text-gray-900">6E Creative Studio</span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            <NavLink to="/projects" className={navLinkClass}>
              <FolderOpen className="w-4 h-4" />
              <span>Projects</span>
            </NavLink>
            <NavLink to="/explore" className={navLinkClass}>
              <Compass className="w-4 h-4" />
              <span>Explore</span>
            </NavLink>
            <NavLink to="/analytics" className={navLinkClass}>
              <TrendingUp className="w-4 h-4" />
              <span>Analytics</span>
            </NavLink>
          </nav>
        </div>

        {/* User info */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[13px] font-semibold text-gray-900">Akshay Malik (Digital ISC)</div>
            <div className="text-[11px] text-gray-500">AKSHAY.MALIK@goindigo.in</div>
          </div>
          <button className="flex items-center gap-1.5 text-[13px] text-gray-600 hover:text-[#1E3A8A] transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
