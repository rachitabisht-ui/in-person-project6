// Week 8: the week 7 one-component portfolio, broken into seven components.
// App's only jobs: own the shared data (the projects array) and render the components in order.
//
// Lifted state (Part 5): `projects` lives here in the parent, not inside Projects.jsx,
// because two children need it: Projects renders the cards, Footer shows the count.
// The parent owns the data; the children receive it as props.

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'fullstack', // must match a filter value in Projects.jsx
    categoryLabel: 'Full-Stack', // what the card displays
    description: 'A modern e-commerce platform built with React and Node.js, featuring shopping cart, payment integration, and admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'https://placehold.co/400x250/4f46e5/ffffff?text=E-Commerce+App',
    featured: true,
  },
  {
    id: 2,
    title: 'Weather Dashboard',
    category: 'frontend',
    categoryLabel: 'Frontend',
    description: 'Clean and intuitive weather dashboard with location search, 7-day forecast, and beautiful animations.',
    tags: ['JavaScript', 'CSS3', 'API'],
    image: 'https://placehold.co/400x250/059669/ffffff?text=Weather+App',
  },
  {
    id: 3,
    title: 'Task Management App',
    category: 'webapp',
    categoryLabel: 'Web App',
    description: 'Productivity app with drag-and-drop functionality, project collaboration, and deadline tracking.',
    tags: ['React', 'TypeScript', 'Firebase'],
    image: 'https://placehold.co/400x250/dc2626/ffffff?text=Task+Manager',
  },
  {
    id: 4,
    title: 'Creative Portfolio',
    category: 'design',
    categoryLabel: 'Design',
    description: 'Responsive portfolio website for a graphic designer with interactive galleries and smooth animations.',
    tags: ['HTML5', 'CSS3', 'GSAP'],
    image: 'https://placehold.co/400x250/7c3aed/ffffff?text=Portfolio+Site',
  },
]

function App() {
  return (
    <div className="portfolio">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} />
      <Contact />
      <Footer projectCount={projects.length} />
    </div>
  )
}

export default App
