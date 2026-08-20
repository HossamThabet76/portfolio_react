import React from 'react'
import './home.css'
import img from '../../assets/me.png'
import HomeIcons from '../home/HomeIcons'
import CV from '../../assets/cv.pdf'

function Home() {
  return (
    <div id='home' className="home container">
      <div className="info">
        <h3>Hello I`m</h3>
        <h1>Hossam Thabet</h1>
        <h3>Front End Developer</h3>
      </div>
      <div className="buttons">
        <a href={CV} className='btn-alt' download>Download CV</a>
        <a href="#contact" className='btn'>Let`s Talk</a>
      </div>
      <div className="image">
        <img src={img} alt="image" />
      </div>
      <HomeIcons/>
      <a href="#about" className='scroll'>Scroll Down</a>
    </div>
  )
}

export default Home