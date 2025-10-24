import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { blurSideItems } from '../config'
import { gallery } from '../data/gallery'

export default function Gallery(){
  const trackRef = useRef(null)
  const [idx, setIdx] = useState(0)
  const doubled = [...gallery, ...gallery]

  useEffect(()=>{
    const id = setInterval(()=> setIdx(i => (i+1)%doubled.length), 3000)
    return ()=> clearInterval(id)
  },[])

  useLayoutEffect(()=>{
    const track = trackRef.current
    if(!track) return
    const items = [...track.children]
    items.forEach(el=> el.classList.remove('focus'))
    const center = items[idx % items.length]
    if(!center) return
    center.classList.add('focus')

    const rect = center.getBoundingClientRect()
    const gap = 18
    const itemW = rect.width + gap
    const offset = (window.innerWidth/2) - (itemW/2) - (idx * itemW)
    track.style.transform = `translateX(${offset}px)`
  },[idx])

  return (
    <section className="slide" aria-labelledby="title-gallery">
      <h2 id="title-gallery" className="secTitle" style={{textAlign:'center'}}>Gallery</h2>
      <div className="gallery" style={{minHeight:'60vh'}}>
        <div className="track" ref={trackRef}>
          {doubled.map((u,i)=>(
            <div key={i} className="gItem">
              <img src={u} alt="gallery" className={blurSideItems? (i===idx?'':'blur-[1.5px] opacity-85') : ''} />
            </div>
          ))}
        </div>
      </div>
      <div className="center" style={{display:'flex',justifyContent:'space-between', marginTop:8}}>
        <button className="tab" onClick={()=> setIdx(i => (i-1 + doubled.length)%doubled.length)}>‹ Prev</button>
        <button className="tab" onClick={()=> setIdx(i => (i+1)%doubled.length)}>Next ›</button>
      </div>
    </section>
  )
}
