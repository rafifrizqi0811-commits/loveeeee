import React, { useRef, useState, useEffect } from 'react'
import { holdMs } from '../config'

const LONG_NOTE = `happyy anniv sayaang aku mau ucapin terimakasiii buatt semua semuanyaa yang udaa terjadi selama kita bersama aku happy sekali bersama kamu aku harap kita selalu bareng selamanyaa walaupun skarang kita ldr tapi aku yakin kitaa bisa melewatin rintangan ini semua aku harap kita kita makin saling mengerti makin sayang makin kompak makin seruu dan saling menjaga kepercayaan ituuu sajaa sayaangg ILOVEYOUUSOOOMUCHHHH!!`;

export default function Anniversary(){
  const areaRef = useRef(null)
  const timerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  function start(){ timerRef.current = setTimeout(()=> setVisible(true), holdMs) }
  function end(){ clearTimeout(timerRef.current); setVisible(false) }

  useEffect(()=>{
    let id; const area = areaRef.current; if(!area) return
    function spawn(){
      const p = document.createElement('div')
      p.className='petal'; p.textContent='🌸'
      p.style.left=(Math.random()*area.clientWidth)+'px'
      p.style.top='-20px'; p.style.opacity='1'
      area.appendChild(p)
      const duration = 5200 + Math.random()*3800
      const drift = (Math.random()*140-70)
      p.animate([
        { transform:'translate(0,0) rotate(0deg)', opacity:1 },
        { transform:`translate(${drift}px, ${area.clientHeight+100}px) rotate(${240+Math.random()*180}deg)`, opacity:.94 }
      ], { duration, easing:'cubic-bezier(.2,.8,.2,1)' }).onfinish = ()=> p.remove()
    }
    function loop(){
      if(visible){ spawn() }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return ()=> cancelAnimationFrame(id)
  },[visible])

  const hearts = Array.from({length:16}).map((_,i)=>(
    <button key={i} onMouseDown={start} onMouseUp={end} onMouseLeave={end}
      onTouchStart={start} onTouchEnd={end}>💗</button>
  ))

  return (
    <section className="slide" aria-labelledby="title-anniv">
      <h2 id="title-anniv" className="secTitle" style={{textAlign:'center'}}>Anniversary</h2>
      <p style={{textAlign:'center'}}>Hold the hearts for a second to reveal the message. Release to hide.</p>
      <div className="hearts">{hearts}</div>
      <div className="center" style={{position:'relative', marginTop:12, display:'grid', placeItems:'center'}}>
        <div className="annivMsg" style={{display: visible ? 'block' : 'none'}}>
          Happy anniversary sayang
        </div>
        <div className="annivMsg" style={{display: visible ? 'block' : 'none', marginTop:8}}>
          {LONG_NOTE}
        </div>
        <div ref={areaRef} className="flowerArea" aria-hidden="true"></div>
      </div>
    </section>
  )
}
