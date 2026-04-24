import React, { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        feedback: '',
        rating: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Folosim backticks (`) pentru template literals
        const confirmationMessage = `
            Name: ${formData.name}
            Email: ${formData.email}
            Feedback: ${formData.feedback}
            Rating: ${formData.rating}
        `;

        const isConfirmed = window.confirm(`Please confirm your details:\n${confirmationMessage}`);

        if (isConfirmed) {
            console.log('Submitting feedback:', formData);
            setFormData({ name: '', email: '', feedback: '', rating: '' });
            alert('Thank you for your valuable feedback!');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="feedback-form">
            <h2>Tell Us What You Think</h2>
            <p>We'd Love to Hear From You!</p>

            <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
            />
            <textarea
                name="feedback"
                placeholder="Your Feedback"
                value={formData.feedback}
                onChange={handleChange}
            ></textarea>

            <div style={{ display: 'flex', gap: '10px', flexDirection: 'column', margin: '10px 0' }}>
                <span>Rate Us:</span>
                <div style={{ display: 'flex', gap: '15px' }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <label key={num}>
                            <input
                                type="radio"
                                name="rating"
                                value={num.toString()}
                                onChange={handleChange}
                                checked={formData.rating === num.toString()}
                            /> {num}
                        </label>
                    ))}
                </div>
            </div>

            <button type="submit">Submit Feedback</button>
        </form>
    );
};

export default FeedbackForm;