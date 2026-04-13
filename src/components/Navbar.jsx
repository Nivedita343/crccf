import { Link } from 'react-router-dom'
import { FaShieldAlt, FaBars } from 'react-icons/fa'
import { useState } from 'react'

function Navbar({ openReportModal }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar">
      <h2 className="logo"><FaShieldAlt /> CR Cyber Crime</h2>
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </button>
      <ul className={isOpen ? 'show' : ''}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
        <li><Link to="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
        <li><Link to="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link></li>
        <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
        <li><Link to="/resources" onClick={() => setIsOpen(false)}>Resources</Link></li>
        <li><Link to="/track" onClick={() => setIsOpen(false)}>Track</Link></li>
        <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
      </ul>
      <button className="report-crime-btn" onClick={openReportModal}>
        Report Crime
      </button>
    </nav>
  )
}

export default Navbar
