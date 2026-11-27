import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Capabilities from '@/components/Capabilities';
import Journey from '@/components/Journey';
import BeyondCode from '@/components/BeyondCode';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Strip from '@/components/comic/Strip';
import Reel from '@/components/Reel';
import PageCounter from '@/components/comic/PageCounter';

const Index = () => {
  const { state, hash } = useLocation();

  // Honour "go to section" requests coming from other routes
  useEffect(() => {
    const id = (state as { scrollTo?: string } | null)?.scrollTo ?? hash.replace('#', '');
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 80);
    return () => clearTimeout(t);
  }, [state, hash]);

  return (
    <>
      <Navbar />
      <PageCounter />
      <main id="main">
        <Hero />
        <Strip words={['Flutter', 'React', 'Node.js', 'Open for work', 'TypeScript', 'Dart']} />
        <Reel />
        <Projects />
        <About />
        <Strip words={['Build', 'Learn', 'Ship']} tone="bone" reverse tilt={1.1} />
        <Capabilities />
        <Journey />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
