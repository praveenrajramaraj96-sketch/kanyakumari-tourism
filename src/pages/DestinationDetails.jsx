import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, MapPin, Share2 } from 'lucide-react';
import { spotsData } from '../data/spots';
import './DestinationDetails.css';

const DestinationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const destination = spotsData.find(spot => spot.id === parseInt(id));

    if (!destination) {
        return (
            <div className="destination-details-container flex items-center justify-center min-vh-100">
                <h2 className="text-3xl text-center">Destination Not Found</h2>
                <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>Go Back Home</button>
            </div>
        );
    }

    return (
        <div className="destination-details-container pt-20">

            {/* Hero Image Section */}
            <div className="dest-hero relative">
                <motion.img
                    src={destination.image}
                    alt={destination.title}
                    className="dest-hero-img"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                />
                <div className="dest-hero-overlay"></div>
                <div className="container dest-hero-content absolute bottom-0 left-0 p-8 z-10 w-full">
                    <motion.button
                        className="back-btn flex items-center gap-2 mb-4"
                        onClick={() => navigate(-1)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <ArrowLeft size={20} /> Back to Destinations
                    </motion.button>

                    <motion.h1
                        className="text-5xl md:text-6xl font-bold text-white mb-2"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {destination.title}
                    </motion.h1>

                    <motion.div
                        className="flex items-center gap-2 text-secondary font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <MapPin size={20} />
                        <span>Kanyakumari, Tamil Nadu</span>
                    </motion.div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container py-16">
                <div className="dest-layout">

                    {/* Main Description */}
                    <motion.div
                        className="dest-main glass-card p-8 md:p-12"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-3xl font-bold">About</h2>
                            <button className="share-btn"><Share2 size={24} /></button>
                        </div>
                        <p className="text-lg text-muted leading-relaxed mb-6">
                            {destination.fullDescription}
                        </p>
                    </motion.div>

                    {/* Sidebar Info */}
                    <motion.div
                        className="dest-sidebar flex flex-col gap-6"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1 }}
                    >
                        <div className="glass-card p-6 info-card">
                            <h3 className="text-xl font-semibold mb-4 border-b pb-3 border-glass">Quick Info</h3>

                            <div className="info-item flex items-start gap-4 mb-4">
                                <div className="info-icon"><Clock size={24} /></div>
                                <div>
                                    <span className="info-label block text-sm text-muted">Timings</span>
                                    <strong className="block text-white">{destination.timing}</strong>
                                </div>
                            </div>

                            <div className="info-item flex items-start gap-4">
                                <div className="info-icon"><Calendar size={24} /></div>
                                <div>
                                    <span className="info-label block text-sm text-muted">Best Time to Visit</span>
                                    <strong className="block text-white">{destination.bestTime}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-6 text-center call-to-action-card">
                            <h3 className="text-xl font-semibold mb-3">Want to Visit?</h3>
                            <p className="text-sm text-muted mb-6">Add this beautiful place to your custom trip itinerary.</p>
                            <button className="btn btn-primary w-full" onClick={() => { navigate('/plan-trip'); window.scrollTo(0, 0); }}>Plan Trip Here</button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default DestinationDetails;
