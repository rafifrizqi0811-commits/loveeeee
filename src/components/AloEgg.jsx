import React, { useEffect, useState } from 'react'

export default function AloEgg({ visible }){
  const [show, setShow] = useState(false)
  useEffect(()=>{ if(!visible) setShow(false) },[visible])
  const onDown = ()=> setShow(true)
  const onUp = ()=> setShow(false)
  return visible ? (
    <>
      <div className="alo" onMouseDown={onDown} onMouseUp={onUp} onMouseLeave={onUp}
        onTouchStart={onDown} onTouchEnd={onUp}>
        <div className="bubble">alooo cantikk</div>
      </div>
      <div className="toast" style={{display: show ? 'block' : 'none'}}>ILOVEYOUU CANTIKK</div>
    </>
  ) : null
}
