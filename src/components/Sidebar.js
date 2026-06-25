import React from 'react'
import './sidebar.css'
import Bcontent from './Bcontent.js'
import{Link} from 'react-router-dom'
const Sidebar = () => {
  return (
    <div className='sidebar-container'>
    <div className='sidebar'>
      <Link to='/' >Home</Link>
      <Link to='/contact'>Contact Us</Link>
    </div>
    <div className='content'>
        <Bcontent />
    </div>
    </div>
  )
}

export default Sidebar;
