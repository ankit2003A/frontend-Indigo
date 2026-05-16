import { useNavigate } from 'react-router-dom'
import { Plus, FolderOpen, Calendar, MoreVertical } from 'lucide-react'

const projects = [
  { id: 'e1736027-a504', name: 'test', updated: '2 hours ago', campaigns: 12, type: 'Destination' },
  { id: 'a4527188-b612', name: 'Summer Sale 2026', updated: '1 day ago', campaigns: 8, type: 'Sales' },
  { id: 'c8821934-d445', name: 'BluChip Rewards', updated: '3 days ago', campaigns: 24, type: 'IndiGo BluChip' },
  { id: 'f1238765-e923', name: 'Munnar Launch', updated: '5 days ago', campaigns: 15, type: 'Destination' },
  { id: 'b9912348-f721', name: 'Festive Campaign', updated: '1 week ago', campaigns: 32, type: 'Social' },
  { id: 'd5544321-g819', name: 'B2B Outreach', updated: '2 weeks ago', campaigns: 6, type: 'D2C' },
]

export default function ProjectsPage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
          <p className="text-[13px] text-gray-500 mt-1">Manage your creative campaigns and brand assets</p>
        </div>
        <button className="btn-primary text-white text-[13px] font-medium px-4 py-2.5 rounded-lg flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {projects.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/projects/${p.id}`)}
            className="card p-5 cursor-pointer hover:border-[#3B5BDB] hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-[#3B5BDB]" />
              </div>
              <button onClick={(e) => e.stopPropagation()} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded transition-all">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <h3 className="text-[15px] font-semibold text-gray-900 mb-1 group-hover:text-[#1E3A8A] transition-colors">{p.name}</h3>
            <span className="inline-block text-[10px] font-medium text-[#1E3A8A] bg-[#EEF2FF] px-2 py-0.5 rounded mb-3">{p.type}</span>
            <div className="flex items-center justify-between text-[12px] text-gray-500 pt-3 border-t border-gray-100">
              <span>{p.campaigns} campaigns</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {p.updated}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
