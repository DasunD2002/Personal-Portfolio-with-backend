// Import React dependency
import React from 'react';
// Import lucide-react icons for visual clarity
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

// Define Footer component
const Footer = () => {
    // Return semantic footer node
    return (
        // Style the footer to sit at the absolute bottom, distinct from other cards
        <footer id="footer" style={{
            backgroundColor: 'rgba(15, 23, 42, 0.95)', // Solid dark background 
            borderTop: '1px solid rgba(255, 255, 255, 0.05)', // Super subtle top border
            padding: '4rem 5% 2rem', // Large padding pushing content nicely
            marginTop: 'auto' // Important for sticky footer layout when page is short
        }}>

            {/* Container inside the footer to cap width */}
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>

                {/* Nice big title leading up to contact info */}
                <h2 className="gradient-text" style={{ fontSize: '2rem', margin: 0 }}>Let's Connect</h2>

                {/* Subtitle text */}
                <p style={{ color: '#94a3b8', textAlign: 'center', maxWidth: '600px' }}>
                    Feel free to reach out for collaborations, discussions, or just to say hi!
                </p>

                {/* CSS flex row container for icons + details */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', width: '100%', marginBottom: '2rem' }}>

                    {/* Email Item */}
                    <a href="mailto:dasun5967@gmail.com" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0', textDecoration: 'none', transition: 'color 0.3s' }}>
                        {/* The icon itself wrapper. Use cyan color */}
                        <Mail size={24} color="#38bdf8" />
                        {/* Visible text label */}
                        <span>dasun5967@gmail.com</span>
                    </a>

                    {/* Phone Item */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0' }}>
                        {/* Icon */}
                        <Phone size={24} color="#38bdf8" />
                        {/* Content text */}
                        <span>+94 77 210 4869</span>
                    </div>

                    {/* LinkedIn Item */}
                    <a href="http://www.linkedin.com/in/dasun-dilhara-2b4493357" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0', textDecoration: 'none' }}>
                        <Linkedin size={24} color="#38bdf8" />
                        <span>LinkedIn Profile</span>
                    </a>

                    {/* GitHub Item */}
                    <a href="https://github.com/DasunD2002" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0', textDecoration: 'none' }}>
                        <Github size={24} color="#38bdf8" />
                        <span>DasunD2002</span>
                    </a>

                </div>

                {/* Super small copyright text at the very bottom edge */}
                <div style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem', width: '100%', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
                    <p>© {new Date().getFullYear()} Dasun Dilhara. All rights reserved.</p>
                </div>

            </div>
        </footer>
    );
};

// Export footer for the App layout
export default Footer;
