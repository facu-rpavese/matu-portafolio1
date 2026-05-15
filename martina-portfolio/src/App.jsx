import Layout     from './components/layout/Layout';
import Hero       from './components/sections/Hero';
import About      from './components/sections/About';
import Skills     from './components/sections/Skills';
import Projects   from './components/sections/Projects';
import Education  from './components/sections/Education';
import Experience from './components/sections/Experience';
import Resume     from './components/sections/Resume';
import Contact    from './components/sections/Contact';

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Experience />
      <Resume />
      <Contact />
    </Layout>
  );
}