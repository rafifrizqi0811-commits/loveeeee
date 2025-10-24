import React, { useEffect, useState } from 'react'
import { heroSlides } from '../data/heroSlides'

export default function Hero({ goTo }){
  const [i, setI] = useState(0)
  useEffect(()=>{
    const id = setInterval(()=> setI(prev => (prev+1)%heroSlides.length), 3000)
    return ()=> clearInterval(id)
  },[])
  return (
    <div className="hero">
      <div className="tagline">
        <div className="meta">Since March 2025  Officially since 25/08/2025</div>
        <h1>Rafif Rizqi Ramadhan &amp;<br/>Audreyelle Febyari</h1>
        <p>A small place to keep our footprints photos stories and all the simple things that make us choose each other day after day.</p>
        <nav className="btns" aria-label="Sections">
          <button className="tab" onClick={()=>goTo(1)}>Our Story</button>
          <button className="tab" onClick={()=>goTo(2)}>Gallery</button>
          <button className="tab" onClick={()=>goTo(3)}>Music</button>
          <button className="tab" onClick={()=>goTo(4)}>Anniversary</button>
        </nav>
      </div>
      <figure className="imgWrap">
        <img src={heroSlides[i]} alt="Our photo slideshow (hero)" />
      </figure>
    </div>
  )
}
