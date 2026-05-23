import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    // Math for the 3D mouse tracking tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Dynamic rotation boundaries (-10 to 10 degrees)
    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    // Handle mouse movement to calculate rotation
    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const mouseX = event.clientX - rect.left - rect.width / 2;
        const mouseY = event.clientY - rect.top - rect.height / 2;
        x.set(mouseX);
        y.set(mouseY);
    };

    // Return card to flat when mouse leaves
    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        // Full viewport height section, relative to hold absolute background items
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            // Hide overflow so animated orbs don't create scrollbars
            overflow: 'hidden',
            padding: '8rem 5% 4rem'
        }}>

            {/* ====== 1. BACKGROUND ANIMATION EFFECTS ====== */}

            {/* Glowing cyan orb, slowly pulses and moves */}
            <motion.div
                animate={{
                    y: [0, -40, 0], // Move vertically
                    x: [0, 30, 0],  // Move horizontally
                    scale: [1, 1.2, 1], // Pulse scale
                    opacity: [0.3, 0.6, 0.3] // Pulse brightness
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    top: '15%',
                    left: '15%',
                    width: '35vw', // Responsive size based on viewport width
                    height: '35vw',
                    maxWidth: '400px',
                    maxHeight: '400px',
                    // Radial gradient fading into transparency
                    background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(15,23,42,0) 70%)',
                    borderRadius: '50%', // Circle shape
                    filter: 'blur(60px)', // Soft blur for glow effect
                    zIndex: 0 // Place behind all text
                }}
            />

            {/* Glowing purple orb, animates at an offset speed for variety */}
            <motion.div
                animate={{
                    y: [0, 50, 0],
                    x: [0, -40, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.5, 0.2]
                }}
                // Use a slightly longer duration to prevent syncing with the cyan orb
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    right: '10%',
                    width: '40vw',
                    height: '40vw',
                    maxWidth: '500px',
                    maxHeight: '500px',
                    background: 'radial-gradient(circle, rgba(129,140,248,0.25) 0%, rgba(15,23,42,0) 70%)',
                    borderRadius: '50%',
                    filter: 'blur(70px)',
                    zIndex: 0
                }}
            />

            {/* ====== 2. FOREGROUND CONTENT ====== */}

            <div className="container" style={{
                // Grid layout used here instead of flex to perfectly split image and text
                display: 'grid',
                // Responsive grid: will naturally stack into a single column on mobile 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                alignItems: 'center',
                gap: '2rem',
                zIndex: 1, // Sit above the glowing background
                position: 'relative',
                width: '100%',
            }}>

                {/* --- Text Content (Left Side) --- */}
                {/* 3D Glass card wrapper */}
                <motion.div
                    className="glass-card"
                    style={{
                        padding: '2rem', // Reduced padding for better mobile fit
                        // Enable 3D rendering context
                        transformStyle: 'preserve-3d',
                        perspective: '1000px',
                        rotateX, // Apply calculated tilt
                        rotateY,
                        width: '100%',
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    // Slide in from the left
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Inner content wrapper moved forward 40px in Z-space to "pop out" of the card */}
                    <div style={{ transform: 'translateZ(40px)' }}>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            style={{ color: '#818cf8', fontWeight: '600', marginBottom: '0.5rem', fontSize: '1rem', letterSpacing: '1px' }}
                        >
                            Hello, I am
                        </motion.p>

                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="gradient-text"
                            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '1rem', lineHeight: '1.2' }}
                        >
                            Dasun Dilhara
                        </motion.h1>

                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            style={{ fontSize: '1.1rem', color: '#cbd5e1', fontWeight: '400', marginBottom: '2rem', lineHeight: '1.5' }}
                        >
                            Undergraduate & Full-Stack Developer driven by innovation and structured problem solving.
                        </motion.h2>

                        {/* Staggered buttons */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.9 }}
                            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
                        >
                            <a href="#projects" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                View My Work <ArrowRight size={20} />
                            </a>
                        </motion.div>
                    </div>
                </motion.div>


                {/* --- Profile Image (Right Side) --- */}
                <motion.div
                    // Pop and scale in effect
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: 'spring', bounce: 0.5, delay: 0.2 }}
                    style={{
                        // Flex to center the image circle perfectly
                        display: 'flex',
                        justifyContent: 'center',
                        position: 'relative',
                        marginTop: '2rem', // Add space when stacked on mobile
                        width: '100%',
                    }}
                >
                    {/* Spinning glowing border around profile image */}
                    <motion.div
                        animate={{ rotate: 360 }} // Spin in a full circle
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: 'absolute',
                            // The ring sits slightly behind and wider than the image container
                            top: '50%', left: '50%',
                            // CSS clamp ensures it shrinks cleanly on small phones
                            width: 'clamp(250px, 80vw, 320px)',
                            height: 'clamp(250px, 80vw, 320px)',
                            transform: 'translate(-50%, -50%)',
                            // Conic gradient creates a sweeping radar-like glow
                            background: 'conic-gradient(from 0deg, transparent 0%, #38bdf8 25%, #818cf8 50%, transparent 100%)',
                            borderRadius: '50%',
                            filter: 'blur(8px)',
                            opacity: 0.8,
                            zIndex: 0
                        }}
                    />

                    {/* Actual circular image container */}
                    <div style={{
                        position: 'relative',
                        width: 'clamp(230px, 75vw, 300px)',
                        height: 'clamp(230px, 75vw, 300px)',
                        borderRadius: '50%',
                        overflow: 'hidden', // Crops the image into a circle
                        border: '4px solid rgba(255,255,255,0.1)',
                        // Fallback background while image loads or if broken
                        backgroundColor: '#1e293b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1, // Sit above the spinning ring
                        boxShadow: '0 0 30px rgba(15,23,42,0.8)' // Drop shadow for depth
                    }}>
                        {/* 
                            PLACEHOLDER IMAGE 
                            Replace this URL with your actual professional photo!
                        */}
                        <img
                            src="../src/assets/img.jpg"
                            alt="Dasun Dilhara"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover', // Fills the circle perfectly without stretching
                                // Smooth transition if you add hover effects later
                                transition: 'transform 0.5s ease'
                            }}
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
