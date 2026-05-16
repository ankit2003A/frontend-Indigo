import { useState } from 'react'
import {
  Send, Loader2, Sparkles, Copy, RefreshCw, Image as ImageIcon, Type,
  Instagram, Facebook, Twitter, MessageCircle, Mail, Download, Heart,
  MessageSquare, Bookmark, Share2, Repeat2, MoreHorizontal, Check, CheckCheck
} from 'lucide-react'

const campaignTypes = ['Select campaign type...', 'D2C', 'Destination', 'IndiGo BluChip', 'Others', 'Sales', 'Social']

const platforms = [
  { id: 'instagram', label: 'Instagram Post', icon: Instagram, aspect: '1:1', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop' },
  { id: 'facebook', label: 'Facebook Post', icon: Facebook, aspect: '4:5', image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&auto=format&fit=crop' },
  { id: 'twitter', label: 'Twitter (X)', icon: Twitter, aspect: '16:9', image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&auto=format&fit=crop' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, aspect: '1:1', image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=800&auto=format&fit=crop' },
  { id: 'email', label: 'Email', icon: Mail, aspect: '16:9', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&auto=format&fit=crop' },
]

const sampleContent = {
  instagram: {
    text: 'New flight, new view ✈️ Delhi to Munnar. When the tea is this fresh, the journey should match. Tap to book your next effortless escape.',
    hashtags: '#IndiGo #DelhiToMunnar #EffortlessTravel #OnTimeAlways #MunnarMoments #TravelSmart',
    cta: null,
  },
  facebook: {
    text: 'Discover Munnar like never before with IndiGo\'s new direct flight from Delhi. Experience misty mountains, lush tea gardens, and the warmth of Kerala — all just a flight away.',
    cta: 'Book now at goIndiGo.in',
  },
  twitter: {
    text: 'New route alert! 🛫 Delhi → Munnar, non-stop. Your next great escape is just a flight away.',
    link: 'goIndiGo.in',
    hashtags: '#IndiGo #DelhiToMunnar',
    chars: 142,
  },
  whatsapp: {
    text: '🌿 *New from IndiGo!*\n\nDelhi to Munnar — non-stop flights now available.\n\n✈️ On-time, every time\n🌄 Direct to Kerala\'s tea country\n💙 Book in seconds',
    cta: 'Reply BOOK or visit goIndiGo.in',
  },
  email: {
    subject: 'Subject: Delhi to Munnar, non-stop flights take off',
    text: 'Meet Munnar, the newest dot on your IndiGo map. Fresh air, lush hills, and now, non-stop flights from Delhi. Arrive on time, every time. Ready to unwind? Your next favourite getaway is just a flight away.',
    cta: 'Book now',
  },
}

export default function SocialTab() {
  const [campaignType, setCampaignType] = useState('Destination')
  const [description, setDescription] = useState('')
  const [hasStarted, setHasStarted] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [activePlatform, setActivePlatform] = useState('email')
  const [imageReady, setImageReady] = useState(false)

  const handleStart = () => {
    if (!description.trim() || campaignType === 'Select campaign type...') return
    setHasStarted(true)
    setIsGenerating(true)
    setImageReady(false)
    setTimeout(() => setIsGenerating(false), 2000)
    setTimeout(() => setImageReady(true), 4500)
  }

  const handleUpdate = () => {
    setIsGenerating(true)
    setImageReady(false)
    setTimeout(() => setIsGenerating(false), 1500)
    setTimeout(() => setImageReady(true), 3500)
  }

  const current = platforms.find((p) => p.id === activePlatform)
  const content = sampleContent[activePlatform]

  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Left: Campaign Details */}
      <div className="col-span-3">
        <div className="card p-5">
          <h2 className="text-[15px] font-semibold text-gray-900 mb-4">Campaign Details</h2>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Campaign Type <span className="text-red-500">*</span>
            </label>
            <select value={campaignType} onChange={(e) => setCampaignType(e.target.value)} className="select">
              {campaignTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="mb-5">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Describe your campaign <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. I want to launch a new summer collection for my sustainable fashion brand 'EcoStyle'. The goal is to drive sales among millennials. The tone should be fun, energetic, and youthful. Key message: Look good while saving the planet, 20% off all weekend."
              className="textarea"
              rows={hasStarted ? 8 : 11}
            />
          </div>

          <button
            onClick={hasStarted ? handleUpdate : handleStart}
            disabled={isGenerating}
            className="btn-primary w-full text-white text-[13px] font-medium py-2.5 rounded-lg flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 spinner" />
                <span>Generating all platforms...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>{hasStarted ? 'Update Campaign' : 'Start Creating'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Middle + Right */}
      {!hasStarted ? (
        <div className="col-span-9">
          <div className="card overflow-hidden">
            <PlatformTabs platforms={platforms} active={activePlatform} onChange={setActivePlatform} />
            <div className="flex flex-col items-center justify-center py-24 px-6">
              <div className="w-12 h-12 rounded-xl bg-[#EEF2FF] flex items-center justify-center mb-4">
                <ImageIcon className="w-6 h-6 text-[#3B5BDB]" />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-900 mb-1.5">Ready to create your campaign?</h3>
              <p className="text-[12px] text-gray-500 text-center max-w-[320px]">
                Fill out the campaign details on the left to generate tailored content for all your social platforms.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Middle: Copywriting */}
          <div className="col-span-5">
            <div className="card overflow-hidden">
              <PlatformTabs platforms={platforms} active={activePlatform} onChange={setActivePlatform} />

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5 text-gray-600" />
                    <span className="text-[13px] font-semibold text-gray-900">Copywriting</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Copy">
                      <Copy className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Regenerate">
                      <RefreshCw className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                  </div>
                </div>

                {isGenerating ? (
                  <CopySkeleton />
                ) : (
                  <PlatformCopy platform={activePlatform} content={content} />
                )}

                <button className="mt-5 flex items-center gap-1.5 text-[12px] text-[#3B5BDB] hover:text-[#1E3A8A] font-medium transition-colors">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Refine this text</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Creative */}
          <div className="col-span-4">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-gray-600" />
                  <span className="text-[13px] font-semibold text-gray-900">Creative ({current.aspect})</span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Download">
                    <Download className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Regenerate">
                    <RefreshCw className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                </div>
              </div>

              <PlatformCreative platform={activePlatform} aspect={current.aspect} image={current.image} ready={imageReady} />

              <button className="mt-5 flex items-center gap-1.5 text-[12px] text-[#3B5BDB] hover:text-[#1E3A8A] font-medium transition-colors">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Refine this image</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

/* ---------- Sub components ---------- */

function PlatformTabs({ platforms, active, onChange }) {
  return (
    <div className="flex items-center gap-1 px-4 pt-3 pb-0 border-b border-gray-200 overflow-x-auto">
      {platforms.map((p) => {
        const Icon = p.icon
        const isActive = active === p.id
        return (
          <button
            key={p.id}
            onClick={() => onChange(p.id)}
            className={`flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium whitespace-nowrap border-b-2 transition-all ${
              isActive
                ? 'border-[#3B5BDB] text-[#1E3A8A]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{p.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function CopySkeleton() {
  return (
    <div className="space-y-2 min-h-[280px]">
      <div className="h-3.5 shimmer rounded w-3/4"></div>
      <div className="h-3.5 shimmer rounded w-full"></div>
      <div className="h-3.5 shimmer rounded w-5/6"></div>
      <div className="h-3.5 shimmer rounded w-2/3"></div>
      <div className="h-3.5 shimmer rounded w-full mt-4"></div>
      <div className="h-3.5 shimmer rounded w-4/5"></div>
    </div>
  )
}

function PlatformCopy({ platform, content }) {
  if (platform === 'email') {
    return (
      <div className="text-[13px] text-gray-700 leading-relaxed min-h-[280px]">
        <p className="font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">{content.subject}</p>
        <p className="whitespace-pre-line">{content.text}</p>
        {content.cta && (
          <p className="mt-4">
            <a className="text-[#3B5BDB] underline font-medium">{content.cta}</a>
          </p>
        )}
      </div>
    )
  }

  if (platform === 'twitter') {
    return (
      <div className="min-h-[280px]">
        <div className="text-[13px] text-gray-700 leading-relaxed">
          <p className="whitespace-pre-line">{content.text}</p>
          {content.link && (
            <p className="mt-2">
              Book now → <a className="text-[#3B5BDB] underline">{content.link}</a>
            </p>
          )}
          {content.hashtags && (
            <p className="mt-2 text-[#3B5BDB]">{content.hashtags}</p>
          )}
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
          <span>Twitter character limit</span>
          <span className="font-semibold text-emerald-600">{content.chars}/280</span>
        </div>
      </div>
    )
  }

  if (platform === 'whatsapp') {
    return (
      <div className="min-h-[280px]">
        <div className="text-[13px] text-gray-700 leading-relaxed">
          <p className="whitespace-pre-line">{content.text}</p>
          {content.cta && (
            <p className="mt-3 text-gray-700">{content.cta}</p>
          )}
        </div>
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2 text-[11px] text-gray-500">
          <MessageCircle className="w-3 h-3 text-emerald-600" />
          <span>WhatsApp formatting: *bold*, _italic_, ~strike~</span>
        </div>
      </div>
    )
  }

  if (platform === 'instagram') {
    return (
      <div className="min-h-[280px]">
        <div className="text-[13px] text-gray-700 leading-relaxed">
          <p className="whitespace-pre-line">{content.text}</p>
          {content.hashtags && (
            <p className="mt-3 text-[#3B5BDB] font-medium">{content.hashtags}</p>
          )}
        </div>
      </div>
    )
  }

  // Facebook
  return (
    <div className="min-h-[280px]">
      <div className="text-[13px] text-gray-700 leading-relaxed">
        <p className="whitespace-pre-line">{content.text}</p>
        {content.cta && (
          <p className="mt-3 text-[#3B5BDB] font-medium">{content.cta}</p>
        )}
      </div>
    </div>
  )
}

function PlatformCreative({ platform, aspect, image, ready }) {
  const aspectClass =
    aspect === '1:1' ? 'aspect-square' :
    aspect === '4:5' ? 'aspect-[4/5]' :
    aspect === '16:9' ? 'aspect-video' : 'aspect-square'

  if (!ready) {
    return (
      <div className={`${aspectClass} bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden relative`}>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-10 h-10 rounded-full border-[3px] border-gray-300 border-t-[#3B5BDB] spinner mb-3" />
          <p className="text-[12px] text-gray-600 font-medium">Generating image...</p>
          <p className="text-[11px] text-gray-400 mt-0.5">This may take a few moments</p>
        </div>
      </div>
    )
  }

  // Instagram - mock IG post frame
  if (platform === 'instagram') {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-300 p-0.5">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-[9px] font-bold text-[#1E3A8A]">6E</span>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-gray-900">indigo.6e</span>
          </div>
          <MoreHorizontal className="w-4 h-4 text-gray-600" />
        </div>
        <div className="aspect-square relative">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-0 right-0 text-center text-white">
            <p className="text-base font-bold">IndiGo</p>
            <p className="text-xs opacity-95">Munnar by IndiGo</p>
          </div>
        </div>
        <div className="px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-gray-700" />
            <MessageSquare className="w-5 h-5 text-gray-700" />
            <Send className="w-5 h-5 text-gray-700" />
          </div>
          <Bookmark className="w-5 h-5 text-gray-700" />
        </div>
      </div>
    )
  }

  // Facebook - mock FB post
  if (platform === 'facebook') {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1877F2] flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">6E</span>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-gray-900">IndiGo</p>
              <p className="text-[10px] text-gray-500">Sponsored · 🌐</p>
            </div>
          </div>
          <MoreHorizontal className="w-4 h-4 text-gray-600" />
        </div>
        <div className="aspect-[4/5] relative">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-0 right-0 text-center text-white">
            <p className="text-lg font-bold">IndiGo to Munnar</p>
            <p className="text-xs opacity-95">Non-stop from Delhi</p>
          </div>
        </div>
        <div className="px-3 py-2 flex items-center justify-around border-t border-gray-100">
          <button className="text-[11px] text-gray-600 font-semibold flex items-center gap-1"><Heart className="w-4 h-4" /> Like</button>
          <button className="text-[11px] text-gray-600 font-semibold flex items-center gap-1"><MessageSquare className="w-4 h-4" /> Comment</button>
          <button className="text-[11px] text-gray-600 font-semibold flex items-center gap-1"><Share2 className="w-4 h-4" /> Share</button>
        </div>
      </div>
    )
  }

  // Twitter - mock tweet
  if (platform === 'twitter') {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <div className="p-3">
          <div className="flex items-start gap-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold text-white">6E</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className="text-[12px] font-bold text-gray-900">IndiGo</span>
                <Check className="w-3 h-3 text-white bg-[#1DA1F2] rounded-full p-0.5" />
                <span className="text-[11px] text-gray-500">@IndiGo6E · 1m</span>
              </div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        <div className="aspect-video relative mx-3 rounded-xl overflow-hidden border border-gray-200">
          <img src={image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="px-3 py-2 flex items-center justify-around text-gray-500">
          <button className="flex items-center gap-1 text-[11px] hover:text-[#1DA1F2]"><MessageSquare className="w-3.5 h-3.5" /> 24</button>
          <button className="flex items-center gap-1 text-[11px] hover:text-emerald-500"><Repeat2 className="w-3.5 h-3.5" /> 86</button>
          <button className="flex items-center gap-1 text-[11px] hover:text-pink-500"><Heart className="w-3.5 h-3.5" /> 312</button>
          <button className="flex items-center gap-1 text-[11px] hover:text-[#1DA1F2]"><Share2 className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    )
  }

  // WhatsApp - mock chat bubble
  if (platform === 'whatsapp') {
    return (
      <div className="bg-[#E5DDD5] rounded-lg p-3" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23d4cdbf' fill-opacity='0.4'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41z'/%3E%3C/g%3E%3C/svg%3E")`
      }}>
        <div className="bg-[#DCF8C6] rounded-lg p-2 max-w-[85%] ml-auto shadow-sm">
          <div className="aspect-square rounded overflow-hidden mb-2">
            <img src={image} alt="" className="w-full h-full object-cover" />
          </div>
          <p className="text-[11px] text-gray-800 leading-snug">
            🌿 *New from IndiGo!*<br />
            Delhi to Munnar — non-stop flights now available.
          </p>
          <div className="flex items-center justify-end gap-1 mt-1">
            <span className="text-[9px] text-gray-500">10:30 AM</span>
            <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
          </div>
        </div>
      </div>
    )
  }

  // Email - mock email preview
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <div className="px-3 py-2 border-b border-gray-100 bg-gray-50/50">
        <p className="text-[10px] text-gray-500 mb-0.5">From: IndiGo &lt;newsletter@goindigo.in&gt;</p>
        <p className="text-[11px] font-semibold text-gray-900">Delhi to Munnar, non-stop flights take off</p>
      </div>
      <div className="aspect-video relative">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-0 right-0 text-center text-white">
          <p className="text-lg font-bold tracking-wide">IndiGo</p>
          <p className="text-sm opacity-95">Munnar by IndiGo</p>
          <p className="text-[10px] opacity-80 mt-1">Book now on goIndiGo.in</p>
        </div>
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded px-2 py-0.5">
          <p className="text-[10px] font-semibold text-[#1E3A8A]">✈ IndiGo</p>
        </div>
      </div>
      <div className="px-3 py-2 text-center">
        <button className="text-[11px] bg-[#1E3A8A] text-white px-4 py-1.5 rounded font-medium">Book now</button>
      </div>
    </div>
  )
}
