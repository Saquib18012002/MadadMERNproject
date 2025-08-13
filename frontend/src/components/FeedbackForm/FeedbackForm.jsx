import React, { useState } from 'react';
import axios from 'axios';
import './FeedbackForm.css';

const FeedbackForm = ({ serviceId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first to submit feedback.');
        return;
      }

      await axios.post(
        'http://localhost:4000/api/feedback',
        { serviceId, rating, comment },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ fixed template literal
          },
        }
      );

      setSubmitted(true);
      setTimeout(() => {
        setIsOpen(false);
        setSubmitted(false);
        setRating(0);
        setComment('');
      }, 2000);
    } catch (error) {
      console.error('Feedback submission failed:', error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="feedback-container">
      {!isOpen ? (
        <button 
          className="feedback-button" 
          onClick={() => setIsOpen(true)}
        >
          Feedback
        </button>
      ) : (
        <div className="feedback-window">
          <button 
            className="feedback-close" 
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
          <h3>Share Your Experience</h3>
          {submitted ? (
            <p>Thank you for your feedback!</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    className={`star ${star <= rating ? 'active' : ''}`}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Your comments..."
                maxLength="500"
              />
              <button type="submit">Submit Feedback</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default FeedbackForm;
