import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SpotCard.css';

const SpotCard = ({ id, image, title, description, delay }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="spot-card glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: delay }}
            whileHover={{ y: -10 }}
        >
            <div className="card-image-wrap">
                <img src={image} alt={title} className="card-image" />
                <div className="card-overlay" />
            </div>
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-desc">{description}</p>
                <div className="card-footer">
                    <span className="location"><MapPin size={16} /> Kanyakumari</span>
                    <button className="explore-btn" onClick={() => { navigate(`/destination/${id}`); window.scrollTo(0, 0); }}>
                        Explore <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default SpotCard;
