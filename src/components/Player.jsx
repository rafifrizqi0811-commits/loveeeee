import React, { useEffect, useState } from 'react'

export default function Player({ audioRef, visible }){
  const [paused, setPaused] = useState(true)
  useEffect(()=>{
    const a = audioRef.current
    if(!a) return
    const onPlay = ()=> setPaused(false)
    const onPause = ()=> setPaused(true)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    return ()=>{ a.removeEventListener('play', onPlay); a.removeEventListener('pause', onPause) }
  },[audioRef])
  return (
    <div className="player" style={{display: visible ? 'block' : 'none'}}>
      <button onClick={()=>{
        const a = audioRef.current; if(!a) return
        if(a.paused) a.play(); else a.pause()
      }}>{paused ? '▶ Play' : '⏸ Pause'}</button>
    </div>
  )
}
