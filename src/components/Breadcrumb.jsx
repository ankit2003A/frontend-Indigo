import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Breadcrumb({ items }) {
  return (
    <div className="max-w-[1600px] mx-auto px-6 py-3 flex items-center gap-2 text-[13px]">
      <Link to="/projects" className="flex items-center gap-1 text-gray-600 hover:text-[#1E3A8A] transition-colors">
        <ChevronLeft className="w-4 h-4" />
        <span>Projects</span>
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-2">
          <span className="text-gray-400">/</span>
          <span className="text-gray-700">{item}</span>
        </span>
      ))}
    </div>
  )
}
