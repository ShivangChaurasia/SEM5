import React, { useRef, useState, useEffect } from 'react'

export default function MusicPlayer({ src = '', singer = 'Unknown Artist', title = 'Untitled Track', cover = '' }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMeta = () => setDuration(audio.duration || 0)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMeta)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMeta)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) audio.play().catch(() => setIsPlaying(false))
    else audio.pause()
  }, [isPlaying])

  function togglePlay() {
    if (!src) return
    setIsPlaying(v => !v)
  }

  function handleSeek(e) {
    const val = Number(e.target.value)
    if (audioRef.current) audioRef.current.currentTime = val
    setCurrentTime(val)
  }

  function formatTime(t = 0) {
    if (!isFinite(t)) return '0:00'
    const mm = Math.floor(t / 60)
    const ss = Math.floor(t % 60).toString().padStart(2, '0')
    return `${mm}:${ss}`
  }

  return (
    <div className="max-w-md mx-auto bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl p-4 text-white">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-white/10 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center">
          {cover ? (
            <img src={cover} alt="cover" className="w-full h-full object-cover" />
          ) : (
            <div className="text-sm text-white/80 px-2">Album</div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="font-bold text-lg truncate">{title}</div>
              <div className="text-sm text-white/80">{singer}</div> 
            </div>
            <div className="text-xs text-white/80">{formatTime(currentTime)} / {formatTime(duration)}</div>
          </div>

          <div className="mt-3">
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              className="w-full h-1 bg-white/30 rounded-lg appearance-none accent-white"
            />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors text-white px-3 py-2 rounded-full shadow-inner"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 4a1 1 0 011 1v10a1 1 0 11-2 0V5a1 1 0 011-1zm7 0a1 1 0 011 1v10a1 1 0 11-2 0V5a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M4.018 14L14.41 8 4.018 2z" />
                </svg>
              )}
              <span className="text-sm">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <div className="text-xs text-white/80">{Math.round((duration ? (currentTime / (duration || 1)) : 0) * 100) || 0}%</div>
          </div>
        </div>
      </div>

      {/* hidden audio element */}
      <audio ref={audioRef} src={src} preload="metadata" />
    </div>
  )
}
