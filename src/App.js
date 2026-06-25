import React from 'react'
import Navbar from './components/Navbar.js'
import Sidebar from './components/Sidebar.js'
import Footer from './components/Footer.js' 
import{BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './components/Home.js'
import Contact from './components/Contact.js'
import Login from './components/Login.js'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/Home' element={<Home />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
