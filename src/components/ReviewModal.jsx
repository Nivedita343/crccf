import { useState, useEffect } from 'react';
import { FaTimes, FaUser, FaEnvelope, FaStar, FaComment } from 'react-icons/fa';

function ReviewModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: '',
    feedback: ''
  });
  const [errors, setErrors] = useState({});

  const ratings = ['1', '2', '3', '4', '5'];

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
    if (!formData.rating) newErrors.rating = 'Required *';
    if (!formData.feedback.trim()) newErrors.feedback = 'Required *';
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
      alert('Review submitted! Thank you for your feedback. (Demo - check console)');
      console.log('Review Data:', formData);
      onClose();
      setFormData({ name: '', email: '', rating: '', feedback: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="report-modal-overlay">
      <div className="report-modal">
        <div className="report-modal-header">
          <h2>Leave a Review <span style={{color: '#ff4444'}}>* Required</span></h2>
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <form className="report-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Your Review</h3>
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  id="name"
                  name="name"
                  placeholder="Your Name *"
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

            <div className="form-group">
              <label htmlFor="rating">Rating *</label>
              <div className="input-wrapper">
                <FaStar className="input-icon" />
                <select
                  id="rating"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  className={errors.rating ? 'error' : ''}
                  required
                >
                  <option value="">Select Rating (1-5 Stars) *</option>
                  {ratings.map(rating => (
                    <option key={rating} value={rating}>{rating} Star{rating > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              {errors.rating && <span className="error-text">{errors.rating}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="feedback">Feedback *</label>
              <div className="textarea-wrapper">
                <FaComment className="input-icon textarea-icon" />
                <textarea
                  id="feedback"
                  name="feedback"
                  placeholder="Share your feedback about our website and services *"
                  rows="6"
                  value={formData.feedback}
                  onChange={handleChange}
                  className={errors.feedback ? 'error' : ''}
                  required
                />
              </div>
              {errors.feedback && <span className="error-text">{errors.feedback}</span>}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReviewModal;

