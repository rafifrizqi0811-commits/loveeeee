import React, { useEffect, useRef } from 'react'

export default function SliderShell({ slide, setSlide, children }){
  const slidesRef = useRef(null)

  useEffect(()=>{
    if(!slidesRef.current) return
    slidesRef.current.style.transform = `translateX(-${slide*100}vw)`
  },[slide])

  useEffect(()=>{
    const el = slidesRef.current
    if(!el) return
    let startX=0, cur=0, dragging=false
    const down = (e)=>{ dragging=true; startX=(e.touches?e.touches[0].clientX:e.clientX); el.style.transition='none' }
    const move = (e)=>{ if(!dragging) return; const x=(e.touches?e.touches[0].clientX:e.clientX); cur=x-startX; el.style.transform=`translateX(calc(${-slide*100}vw + ${cur}px))` }
    const up = ()=>{
      if(!dragging) return
      el.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)'
      if(cur < -80 && slide < children.length-1) setSlide(s=> s+1)
      else if(cur > 80 && slide > 0) setSlide(s=> s-1)
      else el.style.transform = `translateX(-${slide*100}vw)`
      dragging=false; cur=0
    }
    el.addEventListener('mousedown', down); window.addEventListener('mousemove', move); window.addEventListener('mouseup', up)
    el.addEventListener('touchstart', down, {passive:true}); window.addEventListener('touchmove', move, {passive:true}); window.addEventListener('touchend', up)
    return ()=>{
      el.removeEventListener('mousedown', down); window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up)
      el.removeEventListener('touchstart', down); window.removeEventListener('touchmove', move); window.removeEventListener('touchend', up)
    }
  },[slide, children.length])

  const dots = Array.from({length:children.length}).map((_,i)=>(
    <div key={i} className={'dotNav'+(i===slide?' on':'')} onClick={()=> setSlide(i)} />
  ))

  const prev = ()=> setSlide(s => Math.max(0, s-1))
  const next = ()=> setSlide(s => Math.min(children.length-1, s+1))

  return (
    <div className="wrap">
      <div className="slides" ref={slidesRef}>
        {children}
      </div>
      <div className="navArrows" aria-hidden="false">
        <button className="btn left" onClick={prev} aria-label="Previous slide">‹</button>
        <button className="btn right" onClick={next} aria-label="Next slide">›</button>
      </div>
      <div className="dots" style={{position:'absolute',left:0,right:0,bottom:24}}>{dots}</div>
    </div>
  )
}
