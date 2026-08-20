import React from 'react'
import './services.css'
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";

function Services() {
  return (
    <div id='services' className="services">
      <div className="title">
        <p>What I Offer</p>
        <h2>My Services</h2>
      </div>
      <div className="container">
        <div className="cards">
          <div className="card">
            <MdDesignServices className='icon'/>
            <h3>Web Design</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed quam odio autem cupiditate temporibus id!</p>
          </div>
          <div className="card">
            <IoIosRocket className='icon'/>
            <h3>Fast Performance</h3>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat aliquam reprehenderit quas at, eveniet aut!</p>
          </div>
          <div className="card">
            <FaCode className='icon'/>
            <h3>Clean Code</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus blanditiis similique, commodi placeat deserunt</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services