import React from 'react'
import { spotifyEmbed } from '../config'

export default function Music(){
  return (
    <section className="slide" aria-labelledby="title-music">
      <h2 id="title-music" className="secTitle" style={{textAlign:'center'}}>Music</h2>
      <div className="spotifyWrap">
        <iframe className="spotify" src={spotifyEmbed} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify playlist"></iframe>
      </div>
    </section>
  )
}
