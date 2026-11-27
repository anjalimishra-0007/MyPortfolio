import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import PullCord from './components/PullCord';
import BackToTop from './components/BackToTop';
import AbilityCardModal from './components/AbilityCardModal';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import DoorRoomOverlay from './components/DoorRoomOverlay';
import HeroSection from './sections/HeroSection';
import DoorsSection from './sections/DoorsSection';
import AboutSection from './sections/AboutSection';
import JourneySection from './sections/JourneySection';
import ContactFooter from './sections/ContactFooter';

export default function App() {
  const [mode, setMode] = useState('light');
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeDoor, setActiveDoor] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (document.startViewTransition) {
        document.startViewTransition(() => {
          document.documentElement.setAttribute('data-mode', next);
        });
      } else {
        document.documentElement.setAttribute('data-mode', next);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Preloader />
      <Navbar
        onOpenDoor={setActiveDoor}
        onOpenResume={() => setResumeOpen(true)}
      />
      <PullCord mode={mode} onToggle={toggleMode} />

      {/* Reference-style streamlined main flow: Hero -> 4 Doors (disciplines live inside) -> About & Story -> Footer */}
      <main id="main" className="flex-1">
        <HeroSection
          onOpenAbilityCard={() => setAbilityOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenDoor={setActiveDoor}
        />
        <DoorsSection onOpenDoor={setActiveDoor} />
        <AboutSection />
        <JourneySection />
      </main>

      <ContactFooter
        onOpenDoor={setActiveDoor}
        onOpenResume={() => setResumeOpen(true)}
      />
      <BackToTop />

      <DoorRoomOverlay
        doorId={activeDoor}
        onClose={() => setActiveDoor(null)}
        onSwitchDoor={setActiveDoor}
        onSelectProject={setSelectedProject}
      />
      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
