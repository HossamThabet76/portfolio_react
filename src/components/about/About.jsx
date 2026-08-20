import React from 'react'
import './about.css'
import AboutImage from '../../assets/me.png'
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

function About() {
  return (
    <div id='about' className="about">
      <div className="title">
        <p>Get To Know</p>
        <h2>About Me</h2>
      </div>
      <div className="container">
        <div className="bag-image">
          <div className="image">
            <img src={AboutImage} alt="umg" />
          </div>
        </div>
        <div className="details">
          <div className="cards">
            <div className="card">
              <a href="#"><FaAward /></a>
              <h4>Experience</h4>
              <p>3+ years Working</p>
            </div>
            <div className="card">
              <a href="#"><FiUsers /></a>
              <h4>Clients</h4>
              <p>200+ WorldWide</p>
            </div>
            <div className="card">
              <a href="#"><VscFolderLibrary /></a>
              <h4>Projects</h4>
              <p>80+ Completed</p>
            </div>
          </div>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quam voluptatum molestiae saepe temporibus eos aut modi laborum. Sapiente, accusamus hic?</p>
          <a href="#contact" className='btn'>Let`s Talk</a>
        </div>
      </div>
    </div>
  )
}

export default About