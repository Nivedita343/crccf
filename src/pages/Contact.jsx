
function Contact() {
  return (
    <div className="page">
      <h1>Contact Us</h1>

      <p><b>Contact & Support Hub</b>
      <br />
Connect with the right department. Select an option below to get started.</p>

      <div className="contact-container">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <br /><br />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button>Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Helpline</h3>
          <p>📞 1930</p>
          <p>📧 support@cybercrime.gov.in</p>
          <p>📍 India</p>
        </div>
      </div>
    </div>
  )
}

export default Contact