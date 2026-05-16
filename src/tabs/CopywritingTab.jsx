import { useState } from 'react'
import { PenLine, Loader2, Copy, History, Sparkles, Check } from 'lucide-react'

const channels = ['Print Ad', 'Email', 'Social Post', 'Banner Ad', 'Push Notification', 'SMS', 'Landing Page']

const sampleOptions = [
  {
    title: 'Travel should feel this easy',
    body: 'Imagine boarding without a second thought, and arriving right when you said you would. There are enough hurdles in life, but your flights need not be one of them. IndiGo gives you the peace of mind that comes with on-time reliability and seamless journeys. That\'s travel as it should be — simple, comfortable, and quietly dependable. We know you have places to be and stories to write, not queues to remember. Book your next effortless escape at goIndiGo.in.',
  },
  {
    title: 'Let anticipation last, not delays',
    body: 'There\'s nothing like the quiet thrill before a trip — the plans, the packing, the places you\'ll discover. IndiGo keeps your excitement intact, not waiting in line or watching the clock. Step on board and feel the difference: breezy check-ins, genuine care, and arrivals right on time. Because every journey should begin with joy, not uncertainty. Leave the waiting behind and fly ahead — start your next adventure at goIndiGo.in.',
  },
  {
    title: 'We measure time in arrivals, not apologies',
    body: 'Ever noticed how some airlines are better at explaining delays than avoiding them? IndiGo prefers to keep time, not make excuses. Skip the dramatic announcements and get straight to your destination — no fuss, no fanfare. Your schedule matters, and our promise is simple: you take off, you touch down, you get on with your day. Why settle for stories when you can just arrive? Find your next on-time flight at goIndiGo.in.',
  },
]

export default function CopywritingTab() {
  const [channel, setChannel] = useState('Print Ad')
  const [brief, setBrief] = useState('')
  const [hasGenerated, setHasGenerated] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [refineText, setRefineText] = useState('')
  const [copiedIdx, setCopiedIdx] = useState(null)

  const handleGenerate = () => {
    if (!brief.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setHasGenerated(true)
    }, 1800)
  }

  const handleApplyRefine = () => {
    if (!refineText.trim() || !hasGenerated) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setRefineText('')
    }, 1500)
  }

  const handleCopy = (idx, text) => {
    navigator.clipboard?.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 1500)
  }

  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Left: Brief panel */}
      <div className="col-span-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <PenLine className="w-4 h-4 text-gray-700" />
            <h2 className="text-[15px] font-semibold text-gray-900">Copywriting</h2>
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Channel <span className="text-red-500">*</span>
            </label>
            <select value={channel} onChange={(e) => setChannel(e.target.value)} className="select">
              {channels.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="mb-5">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Brief <span className="text-red-500">*</span>
            </label>
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe your campaign idea, key message, target audience, tone of voice, and any specific requirements..."
              className="textarea"
              rows={9}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn-primary w-full text-white text-[13px] font-medium py-2.5 rounded-lg flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 spinner" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <PenLine className="w-3.5 h-3.5" />
                <span>Generate Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Generated copy panel */}
      <div className="col-span-8">
        <div className="card p-5 flex flex-col min-h-[600px]">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-gray-900">
              {hasGenerated ? `Generated Copy — ${channel}` : 'Generated Copy'}
            </h3>
            <button className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 transition-colors">
              <History className="w-3.5 h-3.5" />
              <span>History</span>
            </button>
          </div>

          {/* Body */}
          <div className="flex-1">
            {isGenerating && !hasGenerated ? (
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4 bg-gray-50/50">
                    <div className="h-3 shimmer rounded w-1/3 mb-3"></div>
                    <div className="h-3.5 shimmer rounded w-3/4 mb-2"></div>
                    <div className="space-y-1.5">
                      <div className="h-2.5 shimmer rounded"></div>
                      <div className="h-2.5 shimmer rounded"></div>
                      <div className="h-2.5 shimmer rounded w-5/6"></div>
                      <div className="h-2.5 shimmer rounded w-4/5"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : hasGenerated ? (
              <div className="grid grid-cols-3 gap-4">
                {sampleOptions.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`border border-gray-200 rounded-lg p-4 bg-gray-50/50 hover:border-gray-300 transition-all ${isGenerating ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-gray-500 tracking-wider">OPTION {idx + 1}</span>
                      <button
                        onClick={() => handleCopy(idx, opt.body)}
                        className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#1E3A8A] transition-colors"
                      >
                        {copiedIdx === idx ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <h4 className="text-[13px] font-semibold text-gray-900 mb-2">{opt.title}</h4>
                    <p className="text-[12px] text-gray-700 leading-relaxed">{opt.body}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-16">
                <div className="w-12 h-12 rounded-xl bg-[#EEF2FF] flex items-center justify-center mb-4">
                  <PenLine className="w-6 h-6 text-[#3B5BDB]" />
                </div>
                <h3 className="text-[15px] font-semibold text-gray-900 mb-1.5">Your generated copy will appear here</h3>
                <p className="text-[12px] text-gray-500">Select a channel, enter your brief, and click Generate Copy</p>
              </div>
            )}
          </div>

          {/* Refine all options bar - ALWAYS visible */}
          <div className="border-t border-gray-100 pt-4 mt-5">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#3B5BDB]" />
              <span className="text-[12px] font-medium text-gray-700">Refine all options</span>
              {!hasGenerated && (
                <span className="text-[11px] text-gray-400 ml-1">(generate copy first)</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={refineText}
                onChange={(e) => setRefineText(e.target.value)}
                placeholder="e.g. Make it more playful, shorten the headlines, add urgency..."
                className="input flex-1"
                disabled={!hasGenerated || isGenerating}
              />
              <button
                onClick={handleApplyRefine}
                disabled={!hasGenerated || isGenerating || !refineText.trim()}
                className="btn-primary text-white text-[12px] font-medium px-4 py-2.5 rounded-lg whitespace-nowrap flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating && hasGenerated ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 spinner" />
                    <span>Refining...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Apply Refinements</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
