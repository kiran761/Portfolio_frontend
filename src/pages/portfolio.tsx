import { useEffect } from 'react';
import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import ExperienceSection from '@/components/experience-section';
import DSASkillsSection from '@/components/dsa-skills-section';
import ProjectsSection from '@/components/projects-section';
import TechStackSection from '@/components/tech-stack-section';
import CertificationsSection from '@/components/certifications-section';
import ContactSection from '@/components/contact-section';
import AnimatedBackground from '@/components/animated-background';

export default function Portfolio() {
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all glass cards
    document.querySelectorAll('.glass-card').forEach(card => {
      const element = card as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(50px)';
      element.style.transition = 'all 0.6s ease-out';
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-inter overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <DSASkillsSection />
      <ProjectsSection />
      <TechStackSection />
      <CertificationsSection />
      <ContactSection />
      {/* Footer */}
      <footer className="py-12 relative" data-testid="footer">
        <div className="max-w-6xl mx-auto px-6">
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="flex justify-center space-x-8 mb-6">
              <a 
                href="https://linkedin.com/in/kiranrangayagari" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl hover:text-blue-400 transition-all duration-300 hover:scale-125"
                data-testid="link-linkedin-footer"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a 
                href="https://github.com/kiran761" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl hover:text-gray-400 transition-all duration-300 hover:scale-125"
                data-testid="link-github-footer"
              >
                <i className="fab fa-github"></i>
              </a>
              <a 
                href="https://leetcode.com/u/rkirankumar176" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl hover:text-orange-400 transition-all duration-300 hover:scale-125"
                data-testid="link-leetcode-footer"
              >
                <i className="fas fa-code"></i>
              </a>
              <a 
                href="mailto:rkirankumar761@gmail.com" 
                className="text-2xl hover:text-red-400 transition-all duration-300 hover:scale-125"
                data-testid="link-email-footer"
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
            <p className="text-gray-400" data-testid="text-copyright">© 2024 Kiran Kumar Reddy. </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
