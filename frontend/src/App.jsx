// App.jsx specifies the main structure of the entire application
// React is the foundation of our UI components
import React from 'react';

// Import the global styles we defined in index.css
import './index.css';

// Import our custom components that make up the page sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Referees from './components/Referees';
import Footer from './components/Footer';

// Define the main App functional component
function App() {
  // Return the JSX (HTML-like syntax) that forms our app
  return (
    // The main wrapper div for the entire application
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Render the Navbar at the very top of the page */}
      <Navbar />
      
      {/* Main content area where all sections live */}
      <main style={{ flex: 1 }}>
        {/* Render the Hero section (Introduction) */}
        <Hero />
        
        {/* Render the About section (Summary) */}
        <About />
        
        {/* Render the Skills section */}
        <Skills />
        
        {/* Render the Projects section */}
        <Projects />
        
        {/* Render the Education section */}
        <Education />
        
        {/* Render the Referees section */}
        <Referees />
      </main>

      {/* Render the Footer at the very bottom */}
      <Footer />
      
    </div>
  );
}

// Export the App component to be used by main.jsx
export default App;
