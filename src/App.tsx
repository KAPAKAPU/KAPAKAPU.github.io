import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Research from './components/Research';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [dark, setDark] = useState(true);

  const handleToggleTheme = () => setDark((prev) => !prev);

  return (
    <div className={dark ? 'site dark' : 'site light'}>
      <Navbar dark={dark} onToggleTheme={handleToggleTheme} />
      <main id="home">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Certifications />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
