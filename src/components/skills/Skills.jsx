import React from 'react'
import './skills.css'
import JavaScript from '../../assets/javascript.svg'
import CSS from '../../assets/css3.svg'
import React_ from '../../assets/react.svg'
import Tailwind from '../../assets/tailwindcss.svg'
import Node from '../../assets/nodejs.svg'
import Figma from '../../assets/figma.svg'
import Express from '../../assets/expressjs.svg'
import Mongo from '../../assets/mongodb.svg'

function skills() {
  return (
    <div id='skills' className="skills">
      <div className="title">
        <p>What Skills I Have</p>
        <h2>My Experience</h2>
      </div>
      <div className="container">
        <div className="cards">
          <div className="card">
            <img src={CSS} alt="img" />
            <div className="info">
              <h3>CSS</h3>
              <p>User Interface</p>
            </div>
          </div>
          <div className="card">
            <img src={JavaScript} alt="img" />
            <div className="info">
              <h3>JavaScript</h3>
              <p>Introduction</p>
            </div>
          </div>
          <div className="card">
            <img src={React_} alt="img" />
            <div className="info">
              <h3>React</h3>
              <p>FrameWork</p>
            </div>
          </div>
          <div className="card">
            <img src={Tailwind} alt="img" />
            <div className="info">
              <h3>TailwindCSS</h3>
              <p>User Interface</p>
            </div>
          </div>
          <div className="card">
            <img src={Node} alt="img" />
            <div className="info">
              <h3>Node.JS</h3>
              <p>Web Server</p>
            </div>
          </div>
          <div className="card">
            <img src={Figma} alt="img" />
            <div className="info">
              <h3>Figma</h3>
              <p>Design Tool</p>
            </div>
          </div>
          <div className="card">
            <img src={Express} alt="img" />
            <div className="info">
              <h3>Express.JS</h3>
              <p>Node FrameWork</p>
            </div>
          </div>
          <div className="card">
            <img src={Mongo} alt="img" />
            <div className="info">
              <h3>MongoDB</h3>
              <p>Database</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default skills