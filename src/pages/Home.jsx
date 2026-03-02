import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Sun, Droplets, Map } from 'lucide-react';
import SpotCard from '../components/SpotCard';
import { useNavigate } from 'react-router-dom';
import { spotsData } from '../data/spots';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const [viewAll, setViewAll] = useState(false);

    // Determine the spots to show based on state (show 6 initially, or all if viewAll is true)
    const displayedSpots = viewAll ? spotsData : spotsData.slice(0, 6);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <img src="/assets/hero-bg.png" alt="Kanyakumari Sunrise" />
                    <div className="hero-overlay"></div>
                </div>

                <div className="container hero-content">
                    <motion.div
                        className="hero-text-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <motion.span
                            className="badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            Discover India's Edge
                        </motion.span>

                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                        >
                            Explore the Magic of <br />
                            <span className="text-gradient">Kanyakumari</span>
                        </motion.h1>

                        <motion.p
                            className="hero-desc"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                        >
                            Where three oceans meet, spirituality awakens, and breathtaking sunrises paint the sky.
                            Embark on an unforgettable journey to the southernmost tip of incredible India.
                        </motion.p>

                        <motion.div
                            className="hero-buttons"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1 }}
                        >
                            <button className="btn btn-primary btn-lg" onClick={() => { navigate('/plan-trip'); window.scrollTo(0, 0); }}>Plan Your Visit</button>
                            <button className="btn btn-outline btn-lg play-btn">
                                <Play className="play-icon" /> Watch Video
                            </button>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="scroll-indicator">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <div className="mouse">
                            <div className="wheel"></div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="about section" id="about">
                <div className="container">
                    <div className="about-layout">
                        <motion.div
                            className="about-content"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="section-title text-left">About Kanyakumari</h2>
                            <h3 className="about-subtitle">The Land Where Three Oceans Meet</h3>
                            <p className="about-text">
                                Located at the southernmost tip of the Indian subcontinent, Kanyakumari is a mesmerizing destination where the Bay of Bengal, the Arabian Sea, and the Indian Ocean converge. Also known as Cape Comorin, this coastal town is renowned for its spectacular sunrises and sunsets, especially on full moon days when you can witness the sun setting and the moon rising simultaneously.
                            </p>
                            <p className="about-text mb-6">
                                Rich in culture, history, and spiritual heritage, Kanyakumari has been a great center for art and religion for centuries. From the sacred Vivekananda Rock Memorial to the towering Thiruvalluvar Statue, every monument here tells a story of ancient Tamil grandeur and philosophical enlightenment.
                            </p>

                            <div className="about-stats flex gap-6">
                                <div className="stat-item">
                                    <h4 className="text-3xl font-bold text-primary">3</h4>
                                    <span className="text-sm text-muted uppercase tracking-wider">Mighty Oceans</span>
                                </div>
                                <div className="stat-item border-l border-glass pl-6">
                                    <h4 className="text-3xl font-bold text-secondary">3000+</h4>
                                    <span className="text-sm text-muted uppercase tracking-wider">Years of History</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="about-features"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="features-grid-condensed">
                                {[
                                    { icon: <Sun size={28} />, title: "Triveni Sangam", desc: "The holy confluence of three seas." },
                                    { icon: <Droplets size={28} />, title: "Unique Sunrises", desc: "Unforgettable ocean sunrises and sunsets." },
                                    { icon: <Map size={28} />, title: "Rich Heritage", desc: "Incredible historical and cultural monuments." },
                                    { icon: <ArrowRight size={28} />, title: "Spiritual Aura", desc: "A sacred journey for inner peace and meditation." }
                                ].map((feature, idx) => (
                                    <div className="feature-card-small glass-card" key={idx}>
                                        <div className="feature-icon-small">{feature.icon}</div>
                                        <h4 className="feature-title-small">{feature.title}</h4>
                                        <p className="feature-desc-small">{feature.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Spots Section */}
            <section className="spots section" id="spots">
                <div className="container">
                    <motion.div
                        className="section-header flex-header"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <div>
                            <h2 className="section-title text-left">Top Destinations</h2>
                            <p className="section-subtitle text-left">Must-visit places in Kanyakumari that will leave you spellbound.</p>
                        </div>
                        <button className="view-all-btn" onClick={() => setViewAll(!viewAll)}>
                            {viewAll ? 'View Less' : 'View All'} <ArrowRight size={20} className={viewAll ? 'rotate-180 transition-transform duration-300' : 'transition-transform duration-300'} />
                        </button>
                    </motion.div>

                    <div className="spots-grid">
                        {displayedSpots.map((spot, idx) => (
                            <SpotCard
                                key={spot.id}
                                id={spot.id}
                                title={spot.title}
                                description={spot.description}
                                image={spot.image}
                                delay={(idx % 6) * 0.15} // Stagger animation for new cards
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta section">
                <div className="container">
                    <motion.div
                        className="cta-container glass-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="cta-content">
                            <h2>Ready for an Unforgettable Journey?</h2>
                            <p>Book your Kanyakumari tour package today and experience the magic of India's lands end.</p>
                            <button className="btn btn-primary btn-lg" onClick={() => { navigate('/plan-trip'); window.scrollTo(0, 0); }}>Explore Packages</button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
