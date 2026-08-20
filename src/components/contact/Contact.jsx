import React from 'react'
import './contact.css'
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";

function Contact() {
  return (
    <div id='contact' className="contact" id='contact'>
      <div className="title">
        <p>Get in Touch</p>
        <h2>Contact Me</h2>
      </div>
      <div className="container">
        <div className="cards">
          <div className="card">
            <MdOutlineEmail className='icon'/>
            <h4>Email</h4>
            <p>Hossam@gmail.com</p>
            <a href="#">Send Message</a>
          </div>
          <div className="card">
            <RiMessengerLine className='icon'/>
            <h4>Messenger</h4>
            <p>Hossam Thabet</p>
            <a href="#">Send Message</a>
          </div>
          <div className="card">
            <BsWhatsapp className='icon'/>
            <h4>WhatsApp</h4>
            <p>0112456688</p>
            <a href="#">Send Message</a>
          </div>
        </div>
        <div className="inputs">
          <input type="text" placeholder='Your Name'/>
          <input type="email" placeholder='Your Email'/>
          <textarea placeholder='Your Message'></textarea>
          <a href="#" className='btn'>Send Message</a>
        </div>
      </div>
    </div>
  )
}

export default Contact