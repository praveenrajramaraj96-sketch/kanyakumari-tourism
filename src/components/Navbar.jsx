import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            className={`navbar ${isScrolled ? 'glass' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container nav-container">
                <Link to="/" className="logo" onClick={() => window.scrollTo(0, 0)}>
                    <MapPin className="logo-icon" />
                    <span className="text-gradient">Kanyakumari</span>
                </Link>

                <nav className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>Home</Link>
                    <a href="#spots" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Destinations</a>
                    <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
                    <button className="btn btn-primary nav-btn" onClick={() => { setMobileMenuOpen(false); navigate('/plan-trip'); window.scrollTo(0, 0); }}>Plan Trip</button>
                </nav>

                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>
        </motion.header>
    );
};

export default Navbar;
