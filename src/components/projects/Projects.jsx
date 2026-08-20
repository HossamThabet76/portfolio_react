import React from 'react'
import './projects.css'
import Pro1 from '../../assets/portfolio1.jpg'
import Pro2 from '../../assets/portfolio2.jpg'
import Pro3 from '../../assets/portfolio3.jpg'
import Pro4 from '../../assets/portfolio4.jpg'
import Pro5 from '../../assets/portfolio5.png'
import Pro6 from '../../assets/portfolio6.jpg'

function Projects() {
  return (
    <div id='projects' className="projects">
      <div className="title">
        <p>What Projects I Have</p>
        <h2>My Projects</h2>
      </div>
      <div className="container">
        <div className="cards">
          <div className="card">
            <div className="image">
              <img src={Pro1} alt="img" />
            </div>
            <h3>Project 1</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={Pro2} alt="img" />
            </div>
            <h3>Project 2</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={Pro3} alt="img" />
            </div>
            <h3>Project 3</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={Pro4} alt="img" />
            </div>
            <h3>Project 4</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={Pro5} alt="img" />
            </div>
            <h3>Project 5</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={Pro6} alt="img" />
            </div>
            <h3>Project 6</h3>
            <div className="buttons">
              <a href="#" className='btn-alt'>Github</a>
              <a href="#" className='btn'>Live Demo</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects