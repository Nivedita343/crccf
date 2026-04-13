
import { FaUserShield, FaSearch, FaLock } from 'react-icons/fa'

function Services() {
  return (
    <div className="page">
      <h1>Our Services</h1>

      <div className="services">
        <div className="card">
          <FaUserShield className="icon" />
          <h3>Report Crime</h3>
          <p>Register cyber complaints</p>
        </div>

        <div className="card">
          <FaSearch className="icon" />
          <h3>Track Complaint</h3>
          <p>Check complaint status</p>
        </div>

        <div className="card">
          <FaLock className="icon" />
          <h3>Security Tips</h3>
          <p>Stay safe online</p>
        </div>
      </div>
    </div>
  )
}

export default Services