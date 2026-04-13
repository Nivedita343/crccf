function Resources() {
  return (
    <div className="page">
      <h1>Cyber Crime Resources</h1>
      <p style={{fontSize: '18px', color: '#ff4444'}}>Important Helplines &amp; Links</p>

      <section className="resources-section">
        <div className="resource-card">
          <h3>Emergency Helpline</h3>
          <h2 style={{color: '#ff4c4c', fontSize: '36px'}}>1930</h2>
          <p>Call for financial cyber fraud (24x7)</p>
        </div>

        <div className="resource-card">
          <h3>National Cyber Crime Reporting Portal</h3>
          <p>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" style={{color: '#ff6666'}}>cybercrime.gov.in</a>
          </p>
          <p>Official govt portal for reporting</p>
        </div>

        <div className="resource-card">
          <h3>NCRB Cyber Crime</h3>
          <p>
            <a href="https://ncrb.gov.in" target="_blank" rel="noopener noreferrer" style={{color: '#ff6666'}}>ncrb.gov.in</a>
          </p>
          <p>National Crime Records Bureau</p>
        </div>

        <div className="resource-card">
          <h3>Ministry of Home Affairs</h3>
          <p>
            <a href="https://mha.gov.in" target="_blank" rel="noopener noreferrer" style={{color: '#ff6666'}}>mha.gov.in</a>
          </p>
          <p>Cyber security division</p>
        </div>
      </section>

      <section className="cyber-crime-cards-section">
        <h2>Cyber Crime Awareness Cards</h2>
        <div className="resources-section">
          <div className="resource-card">
            <h3>Phishing Awareness</h3>
            <p>Beware of suspicious emails, links, and attachments pretending to be from trusted sources.</p>
            <ul style={{textAlign: 'left', fontSize: '14px'}}>
              <li>✅ Hover over links to check URL</li>
              <li>🚫 Never click unsolicited attachments</li>
              <li>📧 Verify sender before replying</li>
            </ul>
          </div>

          <div className="resource-card">
            <h3>Financial Fraud Protection</h3>
            <p>Protect your money from UPI scams, fake apps, and investment frauds.</p>
            <ul style={{textAlign: 'left', fontSize: '14px'}}>
              <li>💰 Never share UPI PIN or OTP</li>
              <li>🔒 Use app locks and biometrics</li>
              <li>📱 Check beneficiary name before sending</li>
            </ul>
          </div>

          <div className="resource-card">
            <h3>Online Harassment Help</h3>
            <p>Cyberbullying, stalking, and threats - know your rights and reporting options.</p>
            <ul style={{textAlign: 'left', fontSize: '14px'}}>
              <li>📸 Screenshot all evidence</li>
              <li>🚫 Do not retaliate or engage</li>
              <li>📞 Report to platform + 1930</li>
            </ul>
          </div>

          <div className="resource-card">
            <h3>Identity Theft Recovery</h3>
            <p>If your personal info is compromised, follow these recovery steps immediately.</p>
            <ul style={{textAlign: 'left', fontSize: '14px'}}>
              <li>🔑 Change all passwords</li>
              <li>🏦 Contact bank/notify authorities</li>
              <li>🛡️ Monitor accounts/CIBIL score</li>
              <li>📄 File FIR online</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="tips-section">
        <h2>Cyber Safety Tips</h2>
        <ul style={{textAlign: 'left', maxWidth: '800px', margin: '0 auto'}}>
          <li>🔒 Use strong passwords with numbers/symbols</li>
          <li>✅ Enable 2FA on all accounts</li>
          <li>🚫 Never share OTPs or passwords</li>
          <li>🔗 Verify URLs before clicking</li>
          <li>📱 Avoid sensitive transactions on public Wi-Fi</li>
          <li>🛡️ Update apps/OS regularly</li>
          <li>🛑 Report immediately to 1930</li>
          <li>💻 Install reputable antivirus</li>
        </ul>
      </section>
    </div>
  );
}

export default Resources;

