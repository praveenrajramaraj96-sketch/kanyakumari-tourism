import React from 'react';
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer relative">
            <div className="container footer-container">
                <div className="footer-col">
                    <div className="logo footer-logo">
                        <MapPin className="logo-icon" />
                        <span className="text-gradient">Kanyakumari</span>
                    </div>
                    <p className="footer-desc">
                        Experience the magical confluence of three oceans. Discover spirituality, beautiful sunrises, and rich culture at the southernmost tip of India.
                    </p>
                    <div className="social-icons">
                        <a href="#" className="social-icon"><Instagram size={20} /></a>
                        <a href="#" className="social-icon"><Facebook size={20} /></a>
                        <a href="#" className="social-icon"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>Home</a></li>
                        <li><a href="#spots">Destinations</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#gallery">Gallery</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Contact Info</h4>
                    <ul className="footer-contact">
                        <li><MapPin size={18} /><span>Cape Comorin, Tamil Nadu, 629702</span></li>
                        <li><Phone size={18} /><span>+91 98765 43210</span></li>
                        <li><Mail size={18} /><span>explore@kanyakumari.com</span></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Kanyakumari Tourism. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
