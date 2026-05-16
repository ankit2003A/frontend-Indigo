import { TrendingUp, Image as ImageIcon, FileText, Users, ArrowUpRight } from 'lucide-react'

const stats = [
  { label: 'Total Creatives', value: '517', change: '+12.5%', icon: ImageIcon },
  { label: 'Active Campaigns', value: '24', change: '+3.2%', icon: TrendingUp },
  { label: 'Copy Generated', value: '1,284', change: '+18.7%', icon: FileText },
  { label: 'Active Users', value: '36', change: '+2.1%', icon: Users },
]

const recentActivity = [
  { user: 'Akshay Malik', action: 'generated Instagram post for', project: 'Munnar Launch', time: '2m ago' },
  { user: 'Priya Sharma', action: 'created banner for', project: 'BluChip Rewards', time: '14m ago' },
  { user: 'Rahul Verma', action: 'edited image in', project: 'Summer Sale 2026', time: '1h ago' },
  { user: 'Neha Singh', action: 'generated copy for', project: 'B2B Outreach', time: '3h ago' },
  { user: 'Akshay Malik', action: 'created project', project: 'test', time: '5h ago' },
]

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
        <p className="text-[13px] text-gray-500 mt-1">Track creative output and team performance</p>
      </div>

      <div className="grid grid-cols-4 gap-5 mb-8">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#EEF2FF] flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5 text-[#3B5BDB]" />
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {s.change}
                </span>
              </div>
              <p className="text-[12px] text-gray-500 mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 card p-5">
          <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Generation Trends</h3>
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 80, 70, 90, 75, 85, 60, 95, 80, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-[#3B5BDB] to-[#6366F1] rounded-t-md hover:from-[#1E3A8A] hover:to-[#4F46E5] transition-colors cursor-pointer"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-gray-400">M{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#3B5BDB] to-[#1E3A8A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {a.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-gray-700">
                    <span className="font-semibold text-gray-900">{a.user}</span>{' '}
                    {a.action}{' '}
                    <span className="text-[#1E3A8A] font-medium">{a.project}</span>
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
