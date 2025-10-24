import React, { useRef, useState } from 'react'
import './styles.css'
import LockScreen from './components/LockScreen.jsx'
import Player from './components/Player.jsx'
import AloEgg from './components/AloEgg.jsx'
import SliderShell from './components/SliderShell.jsx'
import Hero from './components/Hero.jsx'
import OurStory from './components/OurStory.jsx'
import Gallery from './components/Gallery.jsx'
import Music from './components/Music.jsx'
import Anniversary from './components/Anniversary.jsx'

export default function App(){
  const [unlocked, setUnlocked] = useState(false)
  const [slide, setSlide] = useState(0)
  const audioRef = useRef(null)

  return (
    <>
      {!unlocked && <LockScreen onUnlock={()=> setUnlocked(true)} audioRef={audioRef} />}
      <audio id="bgm" ref={audioRef} src="/song.mp3" preload="auto" loop />
      <Player audioRef={audioRef} visible={unlocked} />
      <AloEgg visible={unlocked && slide===0} />

      <div className={'app'+(unlocked?' ready':'')} hidden={!unlocked}>
        <SliderShell slide={slide} setSlide={setSlide}>
          <section className="slide">
            <Hero goTo={setSlide} />
          </section>
          <section className="slide">
            <OurStory />
          </section>
          <section className="slide">
            <Gallery />
          </section>
          <section className="slide">
            <Music />
          </section>
          <section className="slide">
            <Anniversary />
          </section>
        </SliderShell>
        <footer className="footer">Made with ❤ by Rafif Rizqi Ramadhan for Audreyelle Febyari</footer>
      </div>
    </>
  )
}
