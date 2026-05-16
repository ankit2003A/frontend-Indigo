import { Share2, PenLine, Layout as LayoutIcon, Wand2, ImageIcon } from 'lucide-react'

const tabs = [
  { id: 'social', label: 'Social', icon: Share2 },
  { id: 'copywriting', label: 'Copywriting', icon: PenLine },
  { id: 'banner', label: 'Banner', icon: LayoutIcon },
  { id: 'image-edit', label: 'Image Edit', icon: Wand2 },
  { id: 'image-gen', label: 'Image Gen', icon: ImageIcon },
]

export default function TabNav({ active, onChange }) {
  return (
    <div className="flex items-center justify-center mb-6">
      <div className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-full p-1 shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                isActive
                  ? 'bg-[#EEF2FF] text-[#1E3A8A] shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { tabs }
