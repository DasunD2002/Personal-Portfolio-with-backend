// Import React to create functional components
import React from 'react';
// Import framer-motion for scrolling animations
import { motion } from 'framer-motion';

// Define the About component function
const About = () => {
    // Return the JSX representing the section
    return (
        // Section wrapper with an ID for navigation links and standard padding classes
        <section id="about" className="container section-padding">
            {/* 
        Animated container that fades in and moves up when scrolling into view.
        We use motion.div to apply these effects.
      */}
            <motion.div
                // Initial state before animation triggers - pushed down and transparent
                initial={{ opacity: 0, y: 50 }}
                // Animate up to its original position and become fully visible
                // whileInView triggers the animation only when the user scrolls to it
                whileInView={{ opacity: 1, y: 0 }}
                // Define animation duration in seconds
                transition={{ duration: 0.6 }}
                // viewport={{ once: true }} ensures it only animates the first time you see it
                viewport={{ once: true }}
                // Use the glass CSS utility to give it a premium transparent look
                className="glass-card"
            >
                {/* Section title */}
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About Me</h2>

                {/* Paragraph text with a responsive line-height and relaxed reading experience */}
                <p style={{ lineHeight: '1.8', color: '#cbd5e1', fontSize: '1.1rem', marginBottom: '1rem' }}>
                    Dedicated undergraduate with a passion for software development, web development, mobile application development and UI/UX designing. Currently studying at University of Sri Lanka Institute of Information Technology (SLIIT) and honing my skills in new technologies.
                </p>

                {/* Second paragraph continuing the summary */}
                <p style={{ lineHeight: '1.8', color: '#cbd5e1', fontSize: '1.1rem' }}>
                    New to the field but eager to learn and adapt quickly. Committed to leveraging creativity and technical expertise to drive innovation and deliver impactful projects. Respectful of others' ideas and effectively and collaboratively work with others.
                </p>
            </motion.div>
        </section>
    );
};

// Export the component so App.jsx can use it
export default About;
