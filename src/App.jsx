
import React, { useState, useEffect } from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Report from './pages/Report'
import Track from './pages/Track'
import Login from './pages/Login'
import Resources from './pages/Resources'
import Footer from './components/Footer'
import SafetyMarquee from './components/SafetyMarquee'
import ReportModal from './components/ReportModal'
import ReviewModal from './components/ReviewModal'


import './App.css'

function App() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);
  const [userId, setUserId] = useState(localStorage.getItem('cyberUserId') || `User-${Math.random().toString(36).substr(2, 9)}`);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cyberUserId')) {
      const id = `User-${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('cyberUserId', id);
      setUserId(id);
    }
  }, []);

  const showSecurityWarning = (message) => {
    console.error(`[SECURITY ${new Date().toISOString()}] ${message}`);
    setShowWarning(true);
    setTimeout(() => setShowWarning(false), 3000);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      // PrintScreen detection (key and code for cross-browser)
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        showSecurityWarning('Screenshot attempt blocked - Clipboard cleared');
        navigator.clipboard?.writeText('');
        e.preventDefault();
        return;
      }
      // Disable F12, Ctrl+Shift+I/C, Ctrl+U
      if (e.key === 'F12' ||
          (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C')) ||
          (e.ctrlKey && e.key === 'u')) {
        showSecurityWarning('DevTools access blocked');
        e.preventDefault();
        return;
      }
    };

    const handleVisibilityChange = () => {
      setIsBlurred(document.hidden);
    };

    const handleContextMenu = (e) => {
      showSecurityWarning('Right-click disabled for security');
      e.preventDefault();
    };
    
    //Disable Printing
    document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.key === "p") {
    e.preventDefault();
    alert("Printing is not allowed!");
  }
});

   //Disable btn prtsn
   document.addEventListener('keyup', (e) => {
    if (e.key == 'PrintScreen' || e.keyCode == 44) {
        document.body.style.filter = 'blur(10px)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000); // Remove blur after 3 seconds
    }
});
    
     //Disable screenshot in mobile and tablets
     document.addEventListener('touchstart', function(e) {
    if (e.touches.length >= 3) {
        // Prevent default action (optional, might not stop OS)
        e.preventDefault(); 
        
        // Add a class to blur content or show a "No Screenshots" overlay
        document.body.style.filter = 'blur(10px)';
        document.body.style.pointerEvents = 'none'; // Disable interaction

        alert('Screenshots are prohibited on this page.');
        
        // Revert after a few seconds
        setTimeout(() => {
            document.body.style.filter = '';
            document.body.style.pointerEvents = '';
        }, 2000);
    }
}, { passive: false });


    // Global listeners
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleContextMenu);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  return (
    <>
      {showWarning && (
        <div className="security-warning">
          <strong>⚠️ Security Alert!</strong> Action blocked to protect data.
        </div>
      )}
      <div className="security-watermark">
        CONFIDENTIAL
      </div>
      <div style={{ filter: isBlurred ? 'blur(20px)' : 'none', transition: 'filter 0.3s ease' }}>
<Navbar openReportModal={() => setIsReportModalOpen(true)} openReviewModal={() => setIsReviewModalOpen(true)} />
        <SafetyMarquee />
        <ReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
        <ReviewModal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} />

        <Routes>



        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/report" element={<Report />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/track" element={<Track />} />

        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer openReviewModal={() => setIsReviewModalOpen(true)} />
      </div>
    </>
  )
}

export default App