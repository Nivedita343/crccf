import { useState, useEffect } from 'react';
import { FaTimes, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt } from 'react-icons/fa';

function ReportModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    pincode: '',
    crimeType: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  const crimeTypes = ['Phishing', 'Financial Fraud', 'Online Harassment', 'Identity Theft', 'Hacking', 'Other'];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Required *';
    if (!formData.email.trim()) newErrors.email = 'Required *';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email *';
    if (!formData.phone.trim()) newErrors.phone = 'Required *';
    if (!formData.address.trim()) newErrors.address = 'Required *';
    if (!formData.pincode.trim()) newErrors.pincode = 'Required *';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = '6 digits *';
    if (!formData.crimeType) newErrors.crimeType = 'Required *';
    if (!formData.description.trim()) newErrors.description = 'Required *';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Report submitted! (Demo - check console)');
      console.log('Report Data:', formData);
      onClose();
      setFormData({ name: '', email: '', phone: '', address: '', pincode: '', crimeType: '', description: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="report-modal-overlay">
      <div className="report-modal">
        <div className="report-modal-header">
          <h2>Report Cyber Crime <span style={{color: '#ff4444'}}>* Required</span></h2>
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <form className="report-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  id="name"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  required
                />
              </div>
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  required
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <div className="input-wrapper">
                  <FaPhone className="input-icon" />
                  <input
                    id="phone"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                    required
                  />
                </div>
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="pincode">Pincode *</label>
                <div className="input-wrapper">
                  <FaMapMarkerAlt className="input-icon" />
                  <input
                    id="pincode"
                    name="pincode"
                    placeholder="Pincode *"
                    maxLength="6"
                    value={formData.pincode}
                    onChange={handleChange}
                    className={errors.pincode ? 'error' : ''}
                    required
                  />
                </div>
                {errors.pincode && <span className="error-text">{errors.pincode}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Complete Address *</label>
              <div className="input-wrapper">
                <FaMapMarkerAlt className="input-icon" />
                <input
                  id="address"
                  name="address"
                  placeholder="Complete Address *"
                  value={formData.address}
                  onChange={handleChange}
                  className={errors.address ? 'error' : ''}
                  required
                />
              </div>
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>
          </div>

          <div className="form-section">
            <h3>Incident Details</h3>

            <div className="form-group">
              <label htmlFor="crimeType">Crime Type *</label>
              <div className="input-wrapper">
                <FaFileAlt className="input-icon" />
                <select
                  id="crimeType"
                  name="crimeType"
                  value={formData.crimeType}
                  onChange={handleChange}
                  className={errors.crimeType ? 'error' : ''}
                  required
                >
                  <option value="">Select Crime Type *</option>
                  {crimeTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              {errors.crimeType && <span className="error-text">{errors.crimeType}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Detailed Description of the Incident *</label>
              <div className="textarea-wrapper">
                <FaFileAlt className="input-icon textarea-icon" />
                <textarea
                  id="description"
                  name="description"
                  placeholder="Detailed Description of the Incident *"
                  rows="6"
                  value={formData.description}
                  onChange={handleChange}
                  className={errors.description ? 'error' : ''}
                  required
                />
              </div>
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            <FaFileAlt style={{marginRight: '10px'}} />
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportModal;

