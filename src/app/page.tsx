import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { SnowEffect } from '@/components/SnowEffect';
import Team from '@/components/Team';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0a1628] via-[#1a2642] to-[#0f1b2e] text-white overflow-x-hidden snap-y snap-mandatory h-screen overflow-y-scroll">
      <SnowEffect />
      
      {/* Christmas lights decoration */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-green-500 to-red-500 opacity-60 z-40"></div>
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Team />
        <Contact />
      </div>
      
      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-gray-400 border-t border-gray-800">
        <p>&copy; 2025 Web Server Portfolio~</p>
      </footer>
    </div>
  );
}