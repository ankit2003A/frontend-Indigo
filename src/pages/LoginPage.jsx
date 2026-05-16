import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { X, Plane, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isValid = (() => {
    const v = identifier.trim()
    if (!v) return false
    if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    return /^\d{10}$/.test(v.replace(/\s+/g, ''))
  })()

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (!isValid) {
      setError('Enter a valid email or 10-digit mobile number')
      return
    }
    setError('')
    setIsSubmitting(true)
    setTimeout(() => {
      login(identifier.trim())
      const from = location.state?.from?.pathname || '/projects'
      navigate(from, { replace: true })
    }, 500)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden"
         style={{ background: 'linear-gradient(135deg, #0A1A4F 0%, #1E3A8A 50%, #3B5BDB 100%)' }}>
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-300/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-400/10 blur-3xl"></div>
      </div>

      {/* Top branding */}
      <div className="absolute top-6 left-6 flex items-center gap-2 text-white z-10">
        <div className="w-8 h-8 rounded-md bg-white/15 backdrop-blur flex items-center justify-center">
          <Plane className="w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        <span className="text-[15px] font-semibold">6E Creative Studio</span>
      </div>

      {/* Modal card */}
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 w-[920px] max-w-[95vw] z-10">
        {/* LEFT: Dark branding panel */}
        <div className="bg-black p-10 flex flex-col items-center justify-center text-white relative overflow-hidden min-h-[480px]">
          {/* Stars / dots pattern */}
          <div className="absolute inset-0 opacity-30">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white rounded-full"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                  opacity: 0.3 + ((i * 7) % 70) / 100,
                }}
              />
            ))}
          </div>

          {/* BluChip device */}
          <div className="relative mb-8">
            <div className="w-44 h-44 rounded-2xl border-2 border-white/30 bg-gradient-to-br from-slate-700 via-slate-800 to-black p-1 shadow-2xl relative">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-blue-900 via-slate-900 to-black flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-50">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute bg-cyan-300 rounded-full"
                      style={{
                        width: `${1 + (i % 3)}px`,
                        height: `${1 + (i % 3)}px`,
                        left: `${20 + ((i * 17) % 60)}%`,
                        top: `${20 + ((i * 23) % 60)}%`,
                      }}
                    />
                  ))}
                </div>
                <div className="text-center relative z-10">
                  <p className="text-[8px] uppercase tracking-widest text-cyan-200 opacity-80">BluChip</p>
                  <p className="text-[10px] font-mono text-cyan-100 mt-1">2502447</p>
                </div>
              </div>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[6px] text-white/60 uppercase tracking-wider">Made in IndiGo</div>
            </div>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-cyan-100 mb-2 relative z-10">
            IndiGo
          </h2>
          <h2 className="text-4xl font-bold tracking-tight text-cyan-100 mb-4 relative z-10">
            BluChip<span className="text-cyan-300">.</span>
          </h2>

          <p className="text-[13px] text-white/80 text-center max-w-[240px] leading-snug relative z-10">
            The most hassle-free,<br />
            on-time loyalty program.
          </p>
        </div>

        {/* RIGHT: Login form */}
        <div className="bg-white p-10 flex flex-col justify-center relative min-h-[480px]">
          <button
            type="button"
            onClick={() => {}}
            className="absolute top-5 right-5 p-1 text-gray-400 hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mb-6">
            <h1 className="text-[22px] font-semibold text-gray-900 leading-tight">
              Login or Sign up<br />for IndiGo BluChip
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Enter Mobile No. / Email Id"
                autoFocus
                className={`w-full px-4 py-3.5 rounded-lg border text-[14px] outline-none transition-all ${
                  error
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                    : 'border-gray-200 focus:border-[#3B5BDB] focus:ring-2 focus:ring-[#3B5BDB]/10'
                }`}
              />
              {error && (
                <p className="text-[12px] text-red-500 mt-1.5">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={`w-full py-3.5 rounded-full text-[14px] font-medium text-white transition-all flex items-center justify-center gap-2 ${
                isValid && !isSubmitting
                  ? 'bg-gradient-to-r from-[#1E3A8A] to-[#3B5BDB] hover:shadow-lg hover:shadow-[#3B5BDB]/30'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white spinner"></span>
                  Signing you in...
                </span>
              ) : (
                <>
                  <span>Continue</span>
                  {isValid && <ArrowRight className="w-4 h-4" />}
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-[11px] text-gray-500 leading-relaxed">
              By continuing, you agree to IndiGo's{' '}
              <a className="text-[#1E3A8A] hover:underline cursor-pointer">Terms of Use</a> and{' '}
              <a className="text-[#1E3A8A] hover:underline cursor-pointer">Privacy Policy</a>.
            </p>
            <p className="text-[11px] text-gray-400 mt-3">
              Demo mode — no backend, any valid email/mobile works.
            </p>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-[11px] z-10">
        © 2026 IndiGo · 6E Creative Studio
      </div>
    </div>
  )
}
