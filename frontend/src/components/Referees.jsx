// Import React components
import React from 'react';
// Import framer-motion for animations on scroll
import { motion } from 'framer-motion';

// Component function definition
const Referees = () => {
    // Array of referee objects
    const refereesData = [
        {
            name: 'Ms. Lokesha Weerasinghe',
            title: 'Senior Lecturer',
            department: 'Faculty of Computing | Information Technology',
            qualifications: 'M.Sc. Degree in Information Technology (University of Moratuwa), B.Sc. (Special) Degree in Statistics & Computer Science First Class Honours (University of Kelaniya)',
            email: 'lokesha.w@sliit.lk',
            phone: '0117 544 191 (Office) | 078 2940851'
        },
        {
            name: 'Mr. S.M.B. Harshanath',
            title: 'Lecturer',
            department: 'Faculty of Computing | Software Engineering',
            qualifications: 'MSc in Information Technology (SLIIT 2007), BSc (Hons.) in Management Information Systems (University College, Dublin 2003)',
            email: 'harshanath.s@sliit.lk',
            phone: '077 7762423'
        }
    ];

    // Return the section content
    return (
        // Responsive container using the layout css classes we defined
        <section id="referees" className="container section-padding">
            {/* Title block with drop down animation */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="gradient-text"
                style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
            >
                Referees
            </motion.h2>

            {/* CSS grid for arranging cards dynamically depending on screen width */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>

                {/* Map through the list of referees */}
                {refereesData.map((referee, index) => (
                    // Animate the actual referee cards
                    <motion.div
                        key={index}
                        // Scale up effect
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        // Base the delay on index so they don't pop in at the exact same moment
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        // Style it to look like a premium translucent ID card
                        className="glass-card"
                    >
                        {/* Referee Name loudly styled */}
                        <h3 style={{ fontSize: '1.4rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
                            {referee.name}
                        </h3>

                        {/* Title and department separated by a pipe character */}
                        <p style={{ color: '#818cf8', fontWeight: '500', display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '1rem' }}>
                            <span>{referee.title}</span>
                            <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{referee.department}</span>
                        </p>

                        {/* Academic qualifications shown with smaller muted text */}
                        <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                            {referee.qualifications}
                        </p>

                        {/* Contact Information */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {/* Wrapping email and clicking it triggers the native email client */}
                            <p style={{ color: '#e2e8f0', fontSize: '0.95rem' }}>
                                <strong style={{ color: '#38bdf8' }}>Email:</strong> <a href={`mailto:${referee.email}`} style={{ color: '#e2e8f0', textDecoration: 'none' }}>{referee.email}</a>
                            </p>
                            {/* Visual wrapper for phone numbers */}
                            <p style={{ color: '#e2e8f0', fontSize: '0.95rem' }}>
                                <strong style={{ color: '#38bdf8' }}>Contact:</strong> {referee.phone}
                            </p>
                        </div>
                    </motion.div>
                ))}

            </div>
        </section>
    );
};

// Export to be bundled by Vite
export default Referees;
