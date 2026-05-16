import { Sparkles, Download, Heart } from 'lucide-react'

const creatives = [
  { id: 1, title: 'IndiGo BluChip Day', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&auto=format&fit=crop' },
  { id: 2, title: 'IndiGo to Munnar', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop' },
  { id: 3, title: 'Take off in style', img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&auto=format&fit=crop' },
  { id: 4, title: 'Munnar Express', img: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=600&auto=format&fit=crop' },
  { id: 5, title: 'Mountain Skies', img: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&auto=format&fit=crop' },
  { id: 6, title: 'IndiGo Munnar', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600&auto=format&fit=crop' },
  { id: 7, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop' },
  { id: 8, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop' },
  { id: 9, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop' },
  { id: 10, title: 'Maldives Escape', img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&auto=format&fit=crop' },
  { id: 11, title: 'Yoga Trip', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop' },
  { id: 12, title: 'Sightseeing Tour', img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&auto=format&fit=crop' },
  { id: 13, title: 'Loyalty Rewards', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop' },
  { id: 14, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&auto=format&fit=crop' },
  { id: 15, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&auto=format&fit=crop' },
  { id: 16, title: 'BluChip Offers', img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format&fit=crop' },
  { id: 17, title: 'Stay & Earn', img: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=600&auto=format&fit=crop' },
  { id: 18, title: 'Xandari Resorts', img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&auto=format&fit=crop' },
  { id: 19, title: 'Stay with IndiGo', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop' },
  { id: 20, title: 'Travel & Wellness', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop' },
  { id: 21, title: 'Hotels on IndiGo', img: 'https://images.unsplash.com/photo-1559599189-fe84dea4eb79?w=600&auto=format&fit=crop' },
  { id: 22, title: 'Workation Setup', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop' },
  { id: 23, title: 'Beach Getaway', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop' },
  { id: 24, title: 'Mountain Bliss', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop' },
]

export default function ExplorePage() {
  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Explore</h1>
          <p className="text-[13px] text-gray-500 mt-1">Creatives created with 6E Creative Studio.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#EEF2FF] text-[#1E3A8A] px-3.5 py-2 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[12px] font-semibold">517 imgs generated till today</span>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {creatives.map((c) => (
          <div key={c.id} className="group relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer">
            <img
              src={c.img}
              alt={c.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-[12px] font-semibold mb-2">{c.title}</p>
                <div className="flex items-center gap-1.5">
                  <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-md p-1.5 transition-colors">
                    <Heart className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-md p-1.5 transition-colors">
                    <Download className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>
            </div>
            {/* Brand badge for some */}
            {c.id % 3 === 0 && (
              <div className="absolute top-2 left-2 bg-white/90 backdrop-blur rounded px-1.5 py-0.5">
                <p className="text-[9px] font-bold text-[#1E3A8A]">✈ IndiGo</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
