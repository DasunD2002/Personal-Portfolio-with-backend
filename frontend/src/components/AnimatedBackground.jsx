import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';

const AnimatedBackground = () => {
    // State to hold randomly generated star arrays
    const [stars, setStars] = useState([]);
    const [shootingStars, setShootingStars] = useState([]);

    // Generate stars only once when the component mounts
    useEffect(() => {
        // 1. Generate 150 static, slowly drifting background stars
        const generatedStars = Array.from({ length: 150 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}vh`,
            left: `${Math.random() * 100}vw`,
            size: Math.random() * 2 + 1, // 1px to 3px
            duration: Math.random() * 100 + 50, // Very slow drift (50s to 150s)
            opacity: Math.random() * 0.8 + 0.2
        }));
        setStars(generatedStars);

        // 2. Generate 5 shooting stars with staggered delays
        const generatedShootingStars = Array.from({ length: 5 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 50}vh`, // Start high up in the sky
            delay: Math.random() * 15, // Stagger when they shoot
            duration: Math.random() * 2 + 1 // Fast streak (1s to 3s)
        }));
        setShootingStars(generatedShootingStars);
    }, []);

    // Base fixed full-screen background styling
    const containerStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none', // Ensure it doesn't block clicks on the actual website
        zIndex: -1, // Keep it at the very back
        overflow: 'hidden',
        // Scenic deep night sky gradient
        background: 'linear-gradient(to bottom, #020617 0%, #0f172a 60%, #1e293b 100%)'
    };

    return (
        <div style={containerStyle}>

            {/* --- 1. Drifting Starfield --- */}
            {stars.map((star) => (
                <motion.div
                    key={`star-${star.id}`}
                    // Slowly move left across the screen by 100 viewport width units
                    animate={{ x: ['0vw', '-100vw'] }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        ease: 'linear' // Constant speed
                    }}
                    style={{
                        position: 'absolute',
                        top: star.top,
                        left: star.left,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        backgroundColor: '#ffffff',
                        borderRadius: '50%',
                        opacity: star.opacity,
                        boxShadow: `0 0 ${star.size}px rgba(255,255,255,0.8)` // Small glow
                    }}
                />
            ))}

            {/* --- 2. Shooting Stars (Meteor Shower) --- */}
            {shootingStars.map((star) => (
                <motion.div
                    key={`shoot-${star.id}`}
                    // Streak down and left diagonally while fading in and out
                    animate={{
                        x: ['100vw', '-20vw'],
                        y: ['-20vh', '100vh'],
                        opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay, // Staggered start times
                        ease: 'linear'
                    }}
                    style={{
                        position: 'absolute',
                        top: star.top,
                        right: 0,
                        width: '150px', // Long streak tail
                        height: '2px', // Thin streak
                        // Gradient tail fading out backwards
                        background: 'linear-gradient(270deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
                        transform: 'rotate(-45deg)', // Angle it towards bottom-left
                        boxShadow: '0 0 10px rgba(255,255,255,0.5)'
                    }}
                />
            ))}

            {/* --- 3. High Altitude Airplanes (Night Flights) --- */}

            {/* Plane 1: Large commercial flight moving Left to Right */}
            <motion.div
                animate={{ x: ['-10vw', '110vw'] }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear', delay: 2 }}
                style={{
                    position: 'absolute',
                    top: '20%', // High up
                    left: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}
            >
                {/* Blinking Red Navigation Light on the wing */}
                <motion.div
                    animate={{ opacity: [1, 0, 1] }} // Blink effect
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ width: '6px', height: '6px', backgroundColor: '#ef4444', borderRadius: '50%', boxShadow: '0 0 10px #ef4444' }}
                />
                {/* Plane icon pointing right */}
                <Plane size={24} color="#94a3b8" style={{ transform: 'rotate(45deg)', filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }} />
            </motion.div>

            {/* Plane 2: Higher altitude flight moving Right to Left */}
            <motion.div
                animate={{ x: ['110vw', '-10vw'] }} // Go backwards
                transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 15 }} // Slower, starts later
                style={{
                    position: 'absolute',
                    top: '35%',
                    right: 0,
                    display: 'flex',
                    flexDirection: 'row-reverse', // Put the lights on the other side
                    alignItems: 'center',
                    gap: '6px'
                }}
            >
                {/* Fast blinking White Strobe Light */}
                <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }} // Faster blink
                    style={{ width: '5px', height: '5px', backgroundColor: '#ffffff', borderRadius: '50%', boxShadow: '0 0 10px #ffffff' }}
                />
                {/* Plane icon pointing left */}
                <Plane size={18} color="#64748b" style={{ transform: 'rotate(-135deg)', filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }} />
            </motion.div>

            {/* Plane 3: Extremely high, fast-moving tiny jet */}
            <motion.div
                animate={{ x: ['-10vw', '110vw'], y: ['0vh', '-15vh'] }} // Moving right and slightly upward (climbing)
                transition={{ duration: 25, repeat: Infinity, ease: 'linear', delay: 5 }}
                style={{
                    position: 'absolute',
                    top: '10%',
                    left: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}
            >
                <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    style={{ width: '4px', height: '4px', backgroundColor: '#ef4444', borderRadius: '50%' }}
                />
                <Plane size={14} color="#475569" style={{ transform: 'rotate(25deg)', filter: 'drop-shadow(0px 2px 5px rgba(0,0,0,0.5))' }} />
            </motion.div>

            {/* --- 4. Foreground Scenery (Silhouettes) --- */}

            {/* --- 4. Foreground Scenery Image --- */}

            {/* 
              This is the actual high-quality scenery image generated and placed 
              in the public folder as night-sky.png. It anchors the bottom of the screen.
            */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '40vh', // Take up bottom 40% of screen
                zIndex: 1, // Above stars, but planes can fly behind it
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                {/* We use a mask-image gradient to fade the top of the image smoothly into the dark sky */}
                <img
                    src="/night-sky.png"
                    alt="Night Scenery Background"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover', // Ensure it fills horizontally without distorting
                        objectPosition: 'bottom center', // Keep mountains visible at bottom
                        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%)',
                        maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%)',
                        opacity: 0.9
                    }}
                />
            </div>

        </div>
    );
};

export default AnimatedBackground;
