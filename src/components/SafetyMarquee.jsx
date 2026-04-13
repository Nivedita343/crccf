function SafetyMarquee() {
  return (
    <div className="safety-marquee">
      <marquee behavior="scroll" direction="left" scrollamount="6" onMouseEnter={(e) => e.target.setAttribute('scrollamount', '0')} onMouseLeave={(e) => e.target.setAttribute('scrollamount', '6')}>
        🔒 Use strong, unique passwords • ✅ Enable 2FA everywhere • 🚫 Never share OTPs • 🔗 Verify links before clicking • 📱 Avoid public Wi-Fi for banking • 🛡️ Keep software updated • 🛑 Report fraud to 1930 immediately • 💻 Use antivirus software • 🔒 Use strong, unique passwords • ✅ Enable 2FA everywhere • 🚫 Never share OTPs
      </marquee>
    </div>
  );
}

export default SafetyMarquee;
