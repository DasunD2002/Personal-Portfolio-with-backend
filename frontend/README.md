<!-- README.md for Dasun Dilhara's Portfolio -->

<!-- # Dasun Dilhara - Portfolio Website -->
# Dasun Dilhara - Portfolio Website

<!-- ## Overview -->
## Overview
<!-- This project is a modern, responsive, and creative portfolio website built with React and Vite. -->
This project is a modern, responsive, and creative portfolio website built with React and Vite. 
<!-- It was created as a showcase of my skills, projects, and education for potential internships. -->
It was created as a showcase of my skills, projects, and education for potential internships.

<!-- ## Technologies Used -->
## Technologies Used
<!-- - React.js: Function-based component architecture for modular UI. -->
- **React.js**: Function-based component architecture for modular UI.
<!-- - Vite: Fast frontend build tool. -->
- **Vite**: Fast frontend build tool used to serve and bundle the application.
<!-- - Framer Motion: For subtle 3D tilt effects and entrance animations. -->
- **Framer Motion**: A production-ready motion library for React used here for 3D tilt effects and entrance animations.
<!-- - Lucide React: For clean SVG icons. -->
- **Lucide React**: For clean, modern SVG icons used in the Footer and Education sections.

<!-- ## Setup Instructions -->
## Setup Instructions
<!-- 1. Open your terminal in the project directory. -->
1. Open your terminal in the project directory.
<!-- 2. Run `npm install` to install all necessary dependencies (React, framer-motion, lucide-react). -->
2. Run `npm install` to install all necessary dependencies (React, framer-motion, lucide-react).
<!-- 3. Run `npm run dev` to start the local development server. -->
3. Run `npm run dev` to start the local development server.
<!-- 4. Open the provided localhost link in your web browser (usually http://localhost:5173). -->
4. Open the provided localhost link in your web browser (usually http://localhost:5173).

<!-- ## Core Architecture & Concepts Explained -->
## Core Architecture & Concepts Explained

<!-- This application was built to be easily understandable for an internship review. -->
This application was built to be easily understandable for an internship review.
<!-- Every single line of code in the `src/` directory contains explanatory comments to demonstrate understanding of React fundamentals. -->
**IMPORTANT**: Every single line of code in the `src/` directory contains explanatory comments to demonstrate a deep understanding of React fundamentals.

<!-- ### 1. Component Structure -->
### 1. Component Structure
<!-- The app is broken down into small, reusable functional components stored in `src/components/`. -->
The app is broken down into small, reusable functional components stored in `src/components/` (Navbar, Hero, About, Skills, Projects, Education, Referees, Footer).
<!-- These components are all imported and rendered sequentially in `App.jsx`, which acts as the main layout container. -->
These components are all imported and rendered sequentially in `App.jsx`, which acts as the main layout container.

<!-- ### 2. Styling (Glassmorphism & Dark Theme) -->
### 2. Styling (Glassmorphism & Dark Theme)
<!-- We used standard CSS (`index.css`) rather than complex frameworks like Tailwind or Bootstrap to keep things simple and native. -->
We used standard vanilla CSS (`index.css`) rather than complex frameworks like Tailwind or Bootstrap to keep things simple and showcase native CSS skills.
<!-- A premium dark theme was implemented using a slate background (`#0f172a`) and cyan/purple gradient accents. -->
A premium dark theme was implemented using a slate background (`#0f172a`) and cyan-to-purple gradient accents.
<!-- The `.glass-card` class uses `backdrop-filter: blur(10px)` and semi-transparent backgrounds to create a modern translucent card effect. -->
The reusable `.glass-card` class uses `backdrop-filter: blur(10px)` and semi-transparent backgrounds to create a modern translucent card effect.

<!-- ### 3. 3D Animations (Framer Motion) -->
### 3. 3D Animations (Framer Motion)
<!-- We used `framer-motion` to create an interactive 3D tilt effect on the Hero section and Featured Project Cards. -->
We used `framer-motion` to create an interactive 3D tilt effect on the Hero section and Featured Project Cards.
<!-- 
  It works by tracking the mouse coordinates (`onMouseMove`) relative to the center of the component, 
  transforming those coordinates into minor rotation angles, and applying CSS `rotateX` and `rotateY` transforms 
  along with `perspective` to create depth.
-->
It works by tracking the mouse coordinates (`onMouseMove`) relative to the center of the component, transforming those coordinates into minor rotation degrees, and applying dynamic CSS `rotateX` and `rotateY` transforms. By combining this with `transformStyle: 'preserve-3d'` on the parent and `translateZ()` on the children, we achieve a hardware-accelerated 3D pop-out effect that runs smoothly without lagging the browser.

<!-- ### 4. Scroll Animations -->
### 4. Scroll Animations
<!-- Sections fade in and slide up as you scroll down the page. -->
Sections fade in and slide up dynamically as you scroll down the page.
<!-- This is achieved using Framer Motion's `whileInView` property, which triggers animations precisely when an element enters the viewport. -->
This is achieved using Framer Motion's `whileInView` property, which triggers animations precisely when an element enters the browser viewport.
