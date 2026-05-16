import { useState } from 'react'
import { Upload, History, Loader2, X, Layout as LayoutIcon } from 'lucide-react'

const aspects = ['16:9', '9:16', '1:1', '4:5', '3:2', '2:3']
const resolutions = ['1K', '2K', '4K']

export default function BannerTab() {
  const [brief, setBrief] = useState('')
  const [aspect, setAspect] = useState('16:9')
  const [resolution, setResolution] = useState('1K')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [refImages, setRefImages] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState(null)

  const handleAddImage = (e) => {
    const files = Array.from(e.target.files || [])
    const newImages = files.slice(0, 3 - refImages.length).map(f => ({
      name: f.name,
      url: URL.createObjectURL(f),
    }))
    setRefImages([...refImages, ...newImages])
  }

  const removeImage = (idx) => {
    setRefImages(refImages.filter((_, i) => i !== idx))
  }

  const handleGenerate = () => {
    if (!brief.trim()) return
    setIsGenerating(true)
    setResult(null)
    setTimeout(() => {
      setIsGenerating(false)
      setResult('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&auto=format&fit=crop')
    }, 2500)
  }

  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Left */}
      <div className="col-span-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <LayoutIcon className="w-4 h-4 text-gray-700" />
            <h2 className="text-[15px] font-semibold text-gray-900">Website creative</h2>
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Creative brief <span className="text-red-500">*</span>
            </label>
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe the website hero or layout you want (mood, subject, copy placement, brand cues)..."
              className="textarea"
              rows={5}
              style={{ minHeight: '120px' }}
            />
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Reference images <span className="text-gray-400">(optional, max 3)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {refImages.map((img, idx) => (
                <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(idx)}
                    className="absolute top-0.5 right-0.5 bg-black/60 hover:bg-black/80 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
              {refImages.length < 3 && (
                <label className="flex items-center gap-1.5 px-3 py-2 border border-dashed border-gray-300 rounded-lg text-[12px] text-gray-600 hover:border-[#3B5BDB] hover:text-[#3B5BDB] cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Add images</span>
                  <input type="file" accept="image/*" multiple className="hidden" onChange={handleAddImage} />
                </label>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">Aspect ratio</label>
              <select value={aspect} onChange={(e) => setAspect(e.target.value)} className="select">
                {aspects.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">Resolution hint</label>
              <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="select">
                {resolutions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Custom width <span className="text-gray-400">(px, optional)</span>
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="e.g. 1920"
                className="input"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Custom height <span className="text-gray-400">(px, optional)</span>
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 1080"
                className="input"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn-primary w-full text-white text-[13px] font-medium py-2.5 rounded-lg flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 spinner" />
                <span>Generating website image...</span>
              </>
            ) : (
              <span>Generate website image</span>
            )}
          </button>
        </div>
      </div>

      {/* Right */}
      <div className="col-span-8">
        <div className="card p-5 min-h-[600px] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-gray-900">Result</h3>
            <button className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 transition-colors">
              <History className="w-3.5 h-3.5" />
              <span>History</span>
            </button>
          </div>

          <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center border border-dashed border-gray-200">
            {isGenerating ? (
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-[#3B5BDB] spinner mb-3" />
                <p className="text-[13px] text-gray-600 font-medium">Creating your image...</p>
                <p className="text-[11px] text-gray-400 mt-1">This may take a few moments</p>
              </div>
            ) : result ? (
              <img src={result} alt="Generated" className="max-w-full max-h-full rounded-lg shadow-lg" />
            ) : (
              <p className="text-[13px] text-gray-400">Generated image will appear here</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
