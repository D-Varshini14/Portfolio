import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import AnimatedCursor from './components/AnimatedCursor';
import AmbientField from './components/AmbientField';
import SectionRail from './components/SectionRail';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionIds = useMemo(
    () => ['hero', 'projects', 'experience', 'skills', 'credentials', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="custom-cursor-active relative min-h-screen bg-obsidian-950 text-ivory-100">
        {/* Whisper-subtle editorial grain & live ambient field */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-noise opacity-[0.025]"
        />
        <AmbientField />

        <AnimatedCursor />

        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <SectionRail activeSection={activeSection} />

        <main className="relative z-10">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <Experience />
          <Skills />
          <Credentials />
          <Contact />
        </main>

        <Footer onOpenCommand={() => setCommandOpen(true)} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
