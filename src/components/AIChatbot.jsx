import React, { useState } from 'react';
import { FaRobot, FaTimes } from 'react-icons/fa';
import './AIChatbot.css';

const CYBER_FAQS = [
  {
    question: 'What is Phishing?',
    answer: 'Phishing emails/SMS pretend to be from banks/government. They ask for OTP/passwords or clickable links.',
    precautions: ['Never share OTP/password', 'Verify sender email/phone officially', 'Never click suspicious links', 'Use antivirus']
  },
  {
    question: 'How to avoid OTP Scams?',
    answer: 'Scammers call pretending to be bank/police, ask for OTP to "secure" your account.',
    precautions: ['Banks NEVER ask for OTP over phone', 'Hang up and call official number', 'Never share OTP with anyone', 'Enable 2FA on apps']
  },
  {
    question: 'What are Investment Scams?',
    answer: 'Fake apps/websites promise high returns on crypto/shares.',
    precautions: ['Verify SEBI registration', 'Avoid guaranteed returns', 'Start small and test withdrawal', 'Never invest more than you can lose']
  },
  {
    question: 'How to spot Fake UPI Apps?',
    answer: 'Malicious apps steal your UPI PIN/bank details.',
    precautions: ['Download only from Play Store/App Store', 'Check developer reviews', 'Use only official BHIM/PhonePe/GPay', 'Enable app permissions carefully']
  },
  {
    question: 'What is Digital Arrest Fraud?',
    answer: 'Scammers threaten arrest unless you pay immediately via UPI.',
    precautions: ['Police never demand money over phone', 'Verify by visiting local station', 'Report to 1930 helpline', 'Never pay under pressure']
  },
  {
    question: 'How to secure Online Shopping?',
    answer: 'Fake sites steal card details during checkout.',
    precautions: ['Buy only from known sites (Amazon/Flipkart)', 'Check HTTPS padlock', 'Use virtual cards/UPI', 'Enable transaction SMS alerts']
  },
  {
    question: 'What are QR Code Scams?',
    answer: 'Malicious QR codes redirect to fake payment pages.',
    precautions: ['Preview QR before scanning', 'Never scan unknown QR codes', 'Verify amount before payment', 'Use UPI apps only']
  },
  {
    question: 'How to protect Social Media?',
    answer: 'Fake friend requests/friend-in-need scams.',
    precautions: ['Verify identity via call/video', 'Never send money to "friends"', 'Enable privacy settings', 'Report suspicious accounts']
  }
];

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleChatbot = () => setIsOpen(!isOpen);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button 
        className="ai-chatbot-toggle"
        onClick={toggleChatbot}
        aria-label="AI Cyber Assistant"
      >
        {isOpen ? <FaTimes /> : <FaRobot />}
      </button>

      {/* Chatbot Modal */}
      {isOpen && (
        <div className="ai-chatbot-overlay">
          <div className="ai-chatbot-modal">
            <div className="ai-chatbot-header">
              <div className="ai-avatar">🤖</div>
              <h3>CyberGuard AI Assistant</h3>
              <button className="chat-close" onClick={toggleChatbot}>
                <FaTimes />
              </button>
            </div>
            
            <div className="ai-chatbot-content">
              <p><strong>Ask me about cyber fraud prevention!</strong></p>
              
              <div className="faq-section">
                <h4>🔒 Common Cyber Frauds & Prevention</h4>
                {CYBER_FAQS.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <button 
                      className="faq-question"
                      onClick={() => toggleFAQ(index)}
                    >
                      <span>Q: {faq.question}</span>
                      <span className={`faq-arrow ${activeIndex === index ? 'expanded' : ''}`}>
                        ▼
                      </span>
                    </button>
                    
                    {activeIndex === index && (
                      <div className="faq-answer">
                        <p><strong>{faq.answer}</strong></p>
                        <div className="precautions">
                          <strong>✅ Prevention Steps:</strong>
                          <ul>
                            {faq.precautions.map((step, i) => (
                              <li key={i}>• {step}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AIChatbot;

