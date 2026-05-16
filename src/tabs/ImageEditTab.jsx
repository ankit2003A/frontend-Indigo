import { useState } from 'react'
import { Upload, History, Loader2, X, Wand2, Sparkles } from 'lucide-react'

export default function ImageEditTab() {
  const [sourceImage, setSourceImage] = useState(null)
  const [editPrompt, setEditPrompt] = useState('')
  const [maskMode, setMaskMode] = useState('full')
  const [strength, setStrength] = useState(70)
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState(null)

  const handleUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setSourceImage({ name: file.name, url: URL.createObjectURL(file) })
    }
  }

  const handleGenerate = () => {
    if (!sourceImage || !editPrompt.trim()) return
    setIsGenerating(true)
    setResult(null)
    setTimeout(() => {
      setIsGenerating(false)
      setResult(sourceImage.url)
    }, 2500)
  }

  return (
    <div className="grid grid-cols-12 gap-5">
      <div className="col-span-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Wand2 className="w-4 h-4 text-gray-700" />
            <h2 className="text-[15px] font-semibold text-gray-900">Image Edit</h2>
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Source image <span className="text-red-500">*</span>
            </label>
            {sourceImage ? (
              <div className="relative w-full h-40 rounded-lg overflow-hidden border border-gray-200">
                <img src={sourceImage.url} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => setSourceImage(null)}
                  className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 rounded-full p-1"
                >
                  <X className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#3B5BDB] hover:bg-[#EEF2FF]/30 transition-colors">
                <Upload className="w-6 h-6 text-gray-400 mb-2" />
                <span className="text-[12px] text-gray-600 font-medium">Click to upload image</span>
                <span className="text-[11px] text-gray-400 mt-0.5">PNG, JPG up to 10MB</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </label>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
              Edit prompt <span className="text-red-500">*</span>
            </label>
            <textarea
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder="Describe the changes you want (e.g. change background to sunset, add IndiGo branding, replace airplane model)..."
              className="textarea"
              rows={4}
              style={{ minHeight: '110px' }}
            />
          </div>

          <div className="mb-4">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">Edit mode</label>
            <div className="grid grid-cols-3 gap-1.5">
              {['full', 'inpaint', 'outpaint'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setMaskMode(mode)}
                  className={`py-2 px-2 text-[11px] font-medium rounded-lg border transition-all capitalize ${
                    maskMode === mode
                      ? 'border-[#3B5BDB] bg-[#EEF2FF] text-[#1E3A8A]'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[12px] font-medium text-gray-700">Edit strength</label>
              <span className="text-[12px] font-semibold text-[#1E3A8A]">{strength}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              className="w-full accent-[#3B5BDB]"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !sourceImage}
            className="btn-primary w-full text-white text-[13px] font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 spinner" />
                <span>Editing image...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply Edit</span>
              </>
            )}
          </button>
        </div>
      </div>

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
                <p className="text-[13px] text-gray-600 font-medium">Editing your image...</p>
                <p className="text-[11px] text-gray-400 mt-1">This may take a few moments</p>
              </div>
            ) : result ? (
              <img src={result} alt="Edited" className="max-w-full max-h-full rounded-lg shadow-lg" />
            ) : (
              <p className="text-[13px] text-gray-400">Edited image will appear here</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
