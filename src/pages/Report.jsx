import { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt, FaExclamationTriangle } from 'react-icons/fa';

function Report() {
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
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Report submitted on Report page! (Demo)');
      console.log('Report Data:', formData);
      setFormData({ name: '', email: '', phone: '', address: '', pincode: '', crimeType: '', description: '' });
    }
  };

  return (
    <div className="page">
      <div className="report-header">
        <FaExclamationTriangle className="report-icon" />
        <h1>Report Cyber Crime</h1>
        <p style={{fontSize: '18px', color: '#ff6666', fontWeight: 'bold'}}>Report a Cyber Crime with CRCCF</p>
        <p>Explore resources, guidance, and tools to report cyber crimes effectively and securely</p>
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Personal Information</h3>

          <div className="form-group">
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
            </div>
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input
                name="email"
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <div className="input-wrapper">
                <FaPhone className="input-icon" />
                <input
                  name="phone"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                />
              </div>
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>
            <div className="form-group">
              <div className="input-wrapper">
                <FaMapMarkerAlt className="input-icon" />
                <input
                  name="pincode"
                  placeholder="Pincode *"
                  maxLength="6"
                  value={formData.pincode}
                  onChange={handleChange}
                  className={errors.pincode ? 'error' : ''}
                />
              </div>
              {errors.pincode && <span className="error-text">{errors.pincode}</span>}
            </div>
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <FaMapMarkerAlt className="input-icon" />
              <input
                name="address"
                placeholder="Complete Address *"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
              />
            </div>
            {errors.address && <span className="error-text">{errors.address}</span>}
          </div>
        </div>

        <div className="form-section">
          <h3>Incident Details</h3>

          <div className="form-group">
            <div className="input-wrapper">
              <FaFileAlt className="input-icon" />
              <select
                name="crimeType"
                value={formData.crimeType}
                onChange={handleChange}
                className={errors.crimeType ? 'error' : ''}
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
            <div className="textarea-wrapper">
              <FaFileAlt className="input-icon textarea-icon" />
              <textarea
                name="description"
                placeholder="Detailed Description of the Incident *"
                rows="6"
                value={formData.description}
                onChange={handleChange}
                className={errors.description ? 'error' : ''}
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
  );
}

export default Report;

