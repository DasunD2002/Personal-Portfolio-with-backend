import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Roadmap/Timeline Project Card Component
const ProjectRoadmapItem = ({ title, date, description, points, skills, link, index, isLast }) => {
    // Determine alternating sides based on whether index is even or odd
    // Even items = align items to the left of the timeline
    // Odd items = align items to the right of the timeline
    const isEven = index % 2 === 0;

    // Set up 3D tracking
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [5, -5]);
    const rotateY = useTransform(x, [-100, 100], [-5, 5]);

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const mouseX = event.clientX - rect.left - rect.width / 2;
        const mouseY = event.clientY - rect.top - rect.height / 2;
        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        // The container holding the full width of the timeline slot
        <div style={{
            display: 'flex',
            // On desktop, arrange row left/right. 
            // NOTE: A true responsive design would collapse this to a single column on mobile,
            // but for simplicity & preserving the design natively, we keep flex-direction row.
            flexDirection: isEven ? 'row' : 'row-reverse',
            justifyContent: 'center',
            alignItems: 'stretch', // Stretch to keep the vertical line continuous
            width: '100%',
            maxWidth: '1000px',
            margin: '0 auto',
            position: 'relative',
        }}>

            {/* Content Side (Takes half width minus padding) */}
            <div style={{ flex: 1, padding: isEven ? '0 3rem 4rem 0' : '0 0 4rem 3rem', display: 'flex', justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
                <motion.div
                    // Entrance animation coming from left or right based on side
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true, margin: "-100px" }} // Trigger slightly before it hits the viewport
                    className="glass-card"
                    style={{
                        width: '100%',
                        maxWidth: '500px', // Prevent overly wide cards on massive screens
                        transformStyle: 'preserve-3d',
                        perspective: '1000px',
                        rotateX,
                        rotateY,
                    }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    <div style={{ transform: 'translateZ(30px)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#f8fafc' }}>{title}</h3>
                        <p style={{ color: '#818cf8', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: '500' }}>{date}</p>
                        <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1rem' }}>{description}</p>

                        <ul style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.6', paddingLeft: '1.2rem', marginBottom: '1.5rem' }}>
                            {points.slice(0, 3).map((point, i) => ( // Only show top 3 points for roadmap compactness
                                <li key={i} style={{ marginBottom: '0.3rem' }}>{point}</li>
                            ))}
                        </ul>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <strong style={{ color: '#38bdf8' }}>Skills: </strong>
                            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{skills}</span>
                        </div>

                        {link && (
                            <a href={link} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                                View Project
                            </a>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Center Timeline Spine & Node */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px', position: 'relative' }}>
                {/* The glowing dot node on the timeline */}
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.6, duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#0f172a',
                        border: '4px solid #38bdf8', // Cyan border
                        zIndex: 2,
                        marginTop: '10%', // Offset from the absolute top slightly to align with the card header
                        position: 'relative',
                        boxShadow: '0 0 15px rgba(56,189,248,0.5)' // Glow effect
                    }}
                >
                    {/* Inner pulse ring for extreme glowing effect */}
                    <motion.div
                        animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        style={{
                            position: 'absolute',
                            top: '-4px', left: '-4px', right: '-4px', bottom: '-4px',
                            background: '#38bdf8',
                            borderRadius: '50%',
                            zIndex: -1
                        }}
                    />
                </motion.div>

                {/* The vertical line extending down to the next node. Hidden on the last item. */}
                {!isLast && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        whileInView={{ height: 'calc(100% - 24px + 4rem)', opacity: 1 }} // Fill remainder of container + padding
                        transition={{ duration: 0.8, delay: 0.6 }}
                        viewport={{ once: true }}
                        style={{
                            width: '4px',
                            background: 'linear-gradient(to bottom, #38bdf8, #818cf8)',
                            position: 'absolute',
                            top: '10%',
                            marginTop: '24px', // Offset by dot height
                            zIndex: 1,
                            borderRadius: '2px',
                            boxShadow: '0 0 10px rgba(129,140,248,0.5)'
                        }}
                    />
                )}
            </div>

            {/* Empty Spacer Side (Takes other half of width to keep timeline perfectly centered) */}
            <div style={{ flex: 1 }} />
        </div>
    );
};

const Projects = () => {
    const projectsData = [
        {
            title: 'Herbal Wellness Planner System',
            date: 'July 2025 – September 2025',
            description: 'A full-stack MERN web application designed to support patients with herbal wellness.',
            points: [
                'Designed comprehensive herbal healthcare platform with real-time API integrations.',
                'Implemented dietician appointment scheduling functionality.',
                'Built MERN stack (MongoDB, Express, React, Node) scalable architecture.'
            ],
            skills: 'MERN, REST APIs, UI/UX',
            link: 'https://github.com/DasunD2002/Herbal-Wellness-Planner'
        },
        {
            title: 'Wellness & Habit Tracker',
            date: 'July 2025 – September 2025',
            description: 'Kotlin mobile app tracking habits, moods, hydration, and steps via sensors without external DBs.',
            points: [
                'Engineered offline-first mobile tracker using local storage mechanisms.',
                'Integrated Android sensor APIs for physical step counting.',
                'Developed emoji mood journaling and real-time visualization charts.'
            ],
            skills: 'Kotlin, Android Sensors, Local Storage',
            link: 'https://github.com/DasunD2002/Personal-wellness-and-manage-their-daily-health-routines'
        },
        {
            title: 'Online Customer Care System',
            date: 'April 2025 – June 2025',
            description: 'Platform streamlining issue reporting and requests, improving service workflow.',
            points: [
                'Engineered full customer issue and resolution tracking pipeline.',
                'Developed intuitive UI using Vanilla JS, HTML, and CSS.',
                'Managed backend deployment on Apache Tomcat via Eclipse IDE.'
            ],
            skills: 'Java, JS, HTML/CSS, Tomcat',
            link: null
        },
        {
            title: 'Online Medical Portal',
            date: 'August 2024 – October 2024',
            description: 'Medical appointment node improving accessibility for patients and providers.',
            points: [
                'Developed multi-role backend (Patient, Doctor, Admin) in raw PHP.',
                'Utilized PHPMyAdmin to securely store sensitive medical records.',
                'Delivered real-time intuitive functionality using XAMPP server environments.'
            ],
            skills: 'PHP, PHPMyAdmin, HTML/CSS/JS',
            link: null
        }
    ];

    return (
        <section id="projects" className="container section-padding" style={{ overflow: 'hidden' }}>
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="gradient-text"
                style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}
            >
                Development Journey
            </motion.h2>

            {/* Projects Container */}
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%', position: 'relative' }}>
                {projectsData.map((project, index) => (
                    <ProjectRoadmapItem
                        key={index}
                        index={index}
                        isLast={index === projectsData.length - 1} // Identify last item to avoid rendering extra line
                        title={project.title}
                        date={project.date}
                        description={project.description}
                        points={project.points}
                        skills={project.skills}
                        link={project.link}
                    />
                ))}
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center', marginTop: '3rem', color: '#64748b', fontSize: '0.9rem' }}
            >
                Also completed various solo projects: timetable automation tools, typing games, and more.
            </motion.p>
        </section>
    );
};

export default Projects;
