import React, { useState } from 'react'
import { ourStory } from '../data/ourStory'

export default function OurStory(){
  const [open, setOpen] = useState(false)
  const [item, setItem] = useState(null)
  const onCard = (s)=>{ setItem(s); setOpen(true) }
  return (
    <section className="slide" aria-labelledby="title-story">
      <div className="center">
        <h2 id="title-story" className="secTitle" style={{textAlign:'center', marginBottom: '14px'}}>Our Story</h2>
        <div className="cards">
          {ourStory.map((s,idx)=>(
            <div key={idx} className="card" onClick={()=>onCard(s)}>
              <img src={s.thumb} alt={s.title}/>
              <div><h3 style={{margin:0,color:'#8d115e'}}>{s.title}</h3><p>{s.caption.replaceAll('—',' ')}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="modal" style={{display: open ? 'flex' : 'none'}} onClick={(e)=>{ if(e.target.classList.contains('modal')) setOpen(false) }}>
        <div className="box" role="dialog" aria-modal="true">
          <img src={item?.image} alt={item?.title}/>
          <h3 style={{margin:0,color:'#8c0d5a'}}>{item?.title}</h3>
          <p>{item?.caption?.replaceAll('—',' ')}</p>
          <div style={{textAlign:'right'}}><button className="tab" onClick={()=>setOpen(false)}>Close</button></div>
        </div>
      </div>
    </section>
  )
}
