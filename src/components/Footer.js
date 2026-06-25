import React from 'react'
import './footer.css'

const Footer = ({className=""}) => {
  return (
    <div className={`footer ${className}`}>
      <h1 className='hea'>Copyright © 2026 FlipAmazon. All rights reserved.</h1>
      <p className='para'>Contact us: +91 1234567890 &nbsp;&nbsp;&nbsp;Email: info@flipamazon.com</p>
    </div>
  )
}

export default Footer;
