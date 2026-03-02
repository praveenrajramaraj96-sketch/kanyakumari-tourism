import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Send } from 'lucide-react';
import './PlanTrip.css';

const PlanTrip = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        travelers: '1',
        packageType: 'standard',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                date: '',
                travelers: '1',
                packageType: 'standard',
                message: ''
            });
            window.scrollTo(0, 0);
        }, 4000);
    };

    return (
        <div className="plan-trip-container pt-32 pb-20">
            <div className="container">
                <motion.div
                    className="plan-header text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="badge">Let's Get Started</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 mt-4">Plan Your <span className="text-gradient">Dream Trip</span></h1>
                    <p className="text-muted max-w-2xl mx-auto">Fill out the details below and our travel experts will curate the perfect Kanyakumari itinerary tailored just for you.</p>
                </motion.div>

                <div className="form-wrapper glass-card max-w-4xl mx-auto p-8 md:p-12">
                    {submitted ? (
                        <motion.div
                            className="success-message text-center py-12"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="success-icon mb-6"><Send size={48} /></div>
                            <h2 className="text-3xl font-bold mb-4">Request Sent Successfully!</h2>
                            <p className="text-lg text-muted">Thank you for planning with us, {formData.name}. Our team will contact you at {formData.email} within 24 hours to confirm your itinerary.</p>
                        </motion.div>
                    ) : (
                        <motion.form
                            onSubmit={handleSubmit}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="form-grid">

                                {/* Personal Information */}
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input type="text" id="name" name="name" required placeholder="John Doe" value={formData.name} onChange={handleChange} className="form-input" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" name="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange} className="form-input" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input type="tel" id="phone" name="phone" required placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} className="form-input" />
                                </div>

                                {/* Trip Details */}
                                <div className="form-group relative-icon">
                                    <label htmlFor="date">Planned Date</label>
                                    <div className="input-with-icon">
                                        <Calendar className="input-icon" size={20} />
                                        <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} className="form-input pl-10" />
                                    </div>
                                </div>

                                <div className="form-group relative-icon">
                                    <label htmlFor="travelers">Number of Travelers</label>
                                    <div className="input-with-icon">
                                        <Users className="input-icon" size={20} />
                                        <select id="travelers" name="travelers" value={formData.travelers} onChange={handleChange} className="form-input pl-10">
                                            <option value="1">1 Person</option>
                                            <option value="2">2 People - Couple</option>
                                            <option value="3-5">3-5 People - Family</option>
                                            <option value="6+">6+ People - Group</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group relative-icon">
                                    <label htmlFor="packageType">Package Preference</label>
                                    <div className="input-with-icon">
                                        <MapPin className="input-icon" size={20} />
                                        <select id="packageType" name="packageType" value={formData.packageType} onChange={handleChange} className="form-input pl-10">
                                            <option value="standard">Standard (2 Days / 1 Night)</option>
                                            <option value="premium">Premium (3 Days / 2 Nights)</option>
                                            <option value="luxury">Luxury Retreat (5 Days / 4 Nights)</option>
                                            <option value="pilgrimage">Pilgrimage Special</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="message">Special Requests / Additional Message</label>
                                    <textarea id="message" name="message" rows="4" placeholder="Tell us if you have any specific places you want to visit or dietary requirements..." value={formData.message} onChange={handleChange} className="form-input"></textarea>
                                </div>

                            </div>

                            <div className="text-center mt-10">
                                <button type="submit" className="btn btn-primary btn-lg submit-btn w-full md:w-auto">
                                    Calculate Trip <Send size={20} className="ml-2 inline" />
                                </button>
                            </div>

                        </motion.form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlanTrip;
