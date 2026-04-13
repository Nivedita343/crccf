

import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

function Footer({ openReviewModal }) {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-section">
          <h3>CR Cyber Crime Foundation</h3>
          <p>
            CR Cyber Crime Foundation is highly professional and efficient in their work.
            They not only create strong awareness against cybercrimes but also deliver
            excellent IT services like Java, Python, MERN stack development, SEO,
            and digital marketing.
          </p>
        </div>

        {/* Useful Links */}
        <div className="footer-section">
          <h3>Useful Links</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Education & Internship</li>
            <li>IT and Software</li>
            <li>Gallery</li>
            <li>Report a Cyber Crime</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Office Address */}
        <div className="footer-section">
          <h3>Office Address</h3>
          <p><FaMapMarkerAlt /> Office No. 433, DLF Cyber City, Patia, Bhubaneswar</p>
          <p><FaPhone /> +91 9777999529</p>
          <p><FaEnvelope /> hr@crcybercrime.org</p>
        </div>

        {/* Right Section */}
        <div className="footer-section">
          <h3>Report Cyber Crime</h3>
          <button className="btn-primary">Emergency Report</button>

          <h3 style={{ marginTop: "20px" }}>Review Us</h3>
          <button className="btn-secondary" onClick={openReviewModal}>Add Your Review</button>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 CR Cyber Crime Foundation. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer