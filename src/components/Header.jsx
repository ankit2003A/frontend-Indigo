import { NavLink, Link, useNavigate } from 'react-router-dom'
import { FolderOpen, Compass, TrendingUp, LogOut, Plane } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#1E3A8A] bg-[#EEF2FF]'
        : 'text-gray-600 hover:text-[#1E3A8A] hover:bg-gray-50'
    }`

  const handleSignOut = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const displayName = user?.name || 'Guest'
  const displayRole = user?.role || ''
  const displayEmail = user?.email || ''
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U'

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
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[13px] font-semibold text-gray-900">
              {displayName}{displayRole && ` (${displayRole})`}
            </div>
            <div className="text-[11px] text-gray-500 truncate max-w-[220px]">{displayEmail}</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3B5BDB] to-[#1E3A8A] text-white text-[12px] font-bold flex items-center justify-center shadow-sm">
            {initials}
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 text-[13px] text-gray-600 hover:text-[#1E3A8A] transition-colors ml-1"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
