import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench, Smartphone, Users, GitBranch } from 'lucide-react';

const Skills = () => {
    // We changed the simple strings into objects. 
    // Now, every technical skill has a 'name' and an external 'icon' URL pointing to its official logo.
    const skillCategories = [
        {
            title: 'Programming Languages',
            icon: <Code2 size={24} color="#38bdf8" />,
            skills: [
                { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
                { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
                { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg' },
                { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
                { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
                { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
                { name: 'Dart', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
                { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' }
            ]
        },
        {
            title: 'Web & Mobile Development',
            icon: <Smartphone size={24} color="#38bdf8" />,
            skills: [
                { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
                { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
                { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
                { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
                { name: 'Android', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' }
            ]
        },
        {
            title: 'Databases',
            icon: <Database size={24} color="#38bdf8" />,
            skills: [
                { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
                { name: 'SQL Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg' },
                { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' }
            ]
        },
        {
            title: 'Tools & Platforms',
            icon: <Wrench size={24} color="#38bdf8" />,
            skills: [
                { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
                { name: 'IntelliJ', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg' },
                { name: 'Android Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg' },
                { name: 'Eclipse', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/eclipse/eclipse-original.svg' },
                { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
                { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
                // Some tools like XAMPP don't have extremely recognizable devicons easily available, so we fallback where needed
                { name: 'Trello', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/trello/trello-plain.svg' }
            ]
        },
        {
            title: 'Version Control',
            icon: <GitBranch size={24} color="#38bdf8" />,
            skills: [
                { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
                { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' }
            ]
        },
        {
            title: 'Soft Skills',
            icon: <Users size={24} color="#38bdf8" />,
            // Soft skills are not software, so they have no logos. We keep them as standard strings.
            skills: ['Problem Solving', 'Teamwork & Collaboration', 'Quick Learning', 'Documentation', 'Organizational Skills']
        }
    ];

    return (
        <section id="skills" className="container section-padding">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="gradient-text"
                style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
            >
                Technical & Soft Skills
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {skillCategories.map((category, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="glass-card"
                        style={{ display: 'flex', flexDirection: 'column' }}
                    >
                        {/* Category Header */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '0.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem' }}>
                                {category.icon}
                            </div>
                            <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1.2rem' }}>{category.title}</h3>
                        </div>

                        {/* Rendering the Skills Grid */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            {category.skills.map((skill, skillIndex) => {

                                // If the skill is an object (meaning it has an icon logo), render the animated image
                                if (typeof skill === 'object') {
                                    return (
                                        <motion.div
                                            key={skillIndex}
                                            // Add a constant drifting floating animation to the logos so they feel alive
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: 'easeInOut',
                                                // Randomize the delay slightly so they don't all bounce at the exact same identical time
                                                delay: Math.random() * 2
                                            }}
                                            // The container holding the logo + text
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                padding: '0.8rem',
                                                background: 'rgba(255, 255, 255, 0.03)',
                                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                                borderRadius: '0.8rem',
                                                minWidth: '70px',
                                                transition: 'background 0.3s'
                                            }}
                                            // Simple CSS hover effect without needing motion values
                                            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', scale: 1.05 }}
                                        >
                                            {/* Render the actual SVG Icon */}
                                            <img
                                                src={skill.icon}
                                                alt={skill.name}
                                                style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                                            // Apply custom CSS drop shadow to SVG based on whether it is light/dark theme safe
                                            // Devicons are generally colored naturally.
                                            />
                                            {/* Label below the icon */}
                                            <span style={{ color: '#cbd5e1', fontSize: '0.75rem', fontWeight: '500', textAlign: 'center' }}>
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    );
                                } else {
                                    // If the skill is just a string (Soft Skills like 'Problem Solving')
                                    // Fallback to exactly what we were doing before: simple nice text badges.
                                    return (
                                        <span
                                            key={skillIndex}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                background: 'rgba(129, 140, 248, 0.1)', // Slightly purple background to differentiate soft skills
                                                border: '1px solid rgba(129, 140, 248, 0.2)',
                                                borderRadius: '2rem',
                                                color: '#e0e7ff',
                                                fontSize: '0.9rem',
                                                fontWeight: '500'
                                            }}
                                        >
                                            {skill}
                                        </span>
                                    );
                                }
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
