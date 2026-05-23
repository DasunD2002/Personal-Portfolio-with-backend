// Import React to create functional components
import React from 'react';
// Import framer-motion for animations on scroll
import { motion } from 'framer-motion';
// Use graduation cap icon
import { GraduationCap } from 'lucide-react';

// Define the Education component function
const Education = () => {
    // Array of education objects representing your academic history
    const educationData = [
        {
            // Name of the institution
            institution: 'Sri Lanka Institute of Information Technology',
            // The degree or program name
            degree: 'B.Sc. (Hons) in Information Technology',
            // Current status, year, or duration
            duration: '2023 Nov - Present (3rd year, 1st semester)',
            // Additional notes, like grades
            notes: 'Current CGPA: 3.4'
        },
        {
            institution: 'Panadura Royal College',
            degree: 'G.C.E. Advanced Level in Physical Science (3S)',
            duration: '2009 - 2021',
            // Array for multiple notes
            notes: 'G.C.E. Ordinary Level (4A, 4B, 1C)'
        },
        {
            institution: 'Aquinas College of Higher Studies',
            degree: 'English Course',
            duration: '2019',
            notes: '3-month duration'
        }
    ];

    // Render the Education section
    return (
        // Section wrapper with padding and an ID for navigation
        <section id="education" className="container section-padding">
            {/* Animated section header */}
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="gradient-text"
                style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
            >
                Education History
            </motion.h2>

            {/* Main container for the timeline or list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>

                {/* Loop through each string in our education data array */}
                {educationData.map((item, index) => (
                    // Animate each entry
                    <motion.div
                        key={index}
                        // Start transparent and shifted left
                        initial={{ opacity: 0, x: -20 }}
                        // Animate to full opacity and original position
                        whileInView={{ opacity: 1, x: 0 }}
                        // Stagger animation based on index so they flow in sequentially
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        // Add a subtle border and padding for structure
                        style={{
                            borderLeft: '2px solid #38bdf8', // Cyan left border line
                            paddingLeft: '1.5rem', // Space from the border
                            position: 'relative' // To allow positioning the icon relative to this container
                        }}
                    >
                        {/* The little icon on the timeline */}
                        <div style={{ position: 'absolute', left: '-15px', top: '0', background: '#0f172a', padding: '4px', borderRadius: '50%' }}>
                            <GraduationCap size={20} color="#38bdf8" />
                        </div>

                        {/* Institution formatting */}
                        <h3 style={{ fontSize: '1.3rem', color: '#f8fafc', marginBottom: '0.2rem' }}>
                            {item.institution}
                        </h3>

                        {/* Degree formatting */}
                        <h4 style={{ fontSize: '1.1rem', color: '#818cf8', fontWeight: '500', marginBottom: '0.5rem' }}>
                            {item.degree}
                        </h4>

                        {/* Duration/Year formatting */}
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                            {item.duration}
                        </p>

                        {/* Any additional notes */}
                        <p style={{ color: '#cbd5e1', fontSize: '1rem' }}>
                            {item.notes}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

// Export the component safely
export default Education;
