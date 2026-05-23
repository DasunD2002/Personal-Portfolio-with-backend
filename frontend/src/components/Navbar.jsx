import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    // State to track if the user has scrolled down to add a background blur effect
    const [scrolled, setScrolled] = useState(false);

    // Add scroll event listener to update state
    useEffect(() => {
        const handleScroll = () => {
            // Set true if scrolled more than 50px
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        // Cleanup listener on unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Wrapper style for the glowing border effect
    const wrapperStyle = {
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: '1000px',
        zIndex: 1000,
        // We need padding to reveal the glowing border underneath the actual navbar
        padding: '2px',
        borderRadius: '3rem',
        // Hide the overflowing spinning gradient rectangle
        overflow: 'hidden',
        // Smooth entrance
        transition: 'all 0.3s ease'
    };

    // Actual Inner Navbar Styles
    const navStyle = {
        // Flexbox layout
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        padding: '0.8rem 2rem',

        // Inner Glassmorphism styling based on scroll state 
        backgroundColor: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(16px)',
        borderRadius: '3rem',

        // Ensure inner items sit above the glowing background
        position: 'relative',
        zIndex: 1,
        transition: 'background-color 0.3s ease'
    };

    return (
        <motion.div
            initial={{ y: -100, x: '-50%', opacity: 0 }}
            animate={{ y: 0, x: '-50%', opacity: 1 }}
            transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
            style={wrapperStyle}
        >
            {/* The Spinning Glowing Background Layer */}
            {/* We only show the extreme glow when scrolled, otherwise it's subtle */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    // This element is purposely massive so that when it spins, it always covers the pill shape corners
                    width: '300%',
                    height: '300%',
                    // The actual glowing colors - a sharp line between cyan, purple, and black
                    background: scrolled
                        ? 'conic-gradient(from 0deg, transparent 0%, transparent 40%, #38bdf8 50%, #818cf8 60%, transparent 100%)'
                        : 'conic-gradient(from 0deg, transparent 0%, transparent 40%, rgba(56,189,248,0.3) 50%, rgba(129,140,248,0.3) 60%, transparent 100%)',
                    transformOrigin: '0 0',
                    // The keyframes handle the translate(-50%, -50%) to keep it centered while rotating
                    animation: 'spin-glow 4s linear infinite',
                    zIndex: 0
                }}
            />

            {/* The Actual Navigation Bar sitting inside the wrapper */}
            <nav style={navStyle}>
                {/* Logo area with glowing gradient text */}
                <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                    DD.
                </div>

                {/* Links container. Hidden on mobile via index.css */}
                <div style={{ display: 'flex', gap: '0.5rem' }} className="nav-links">
                    {/* The nav-link class in index.css handles the hover states and animated bottom borders */}
                    <a href="#about" className="nav-link">About</a>
                    <a href="#skills" className="nav-link">Skills</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#footer" className="nav-link">Contact</a>
                </div>
            </nav>
        </motion.div>
    );
};

export default Navbar;
