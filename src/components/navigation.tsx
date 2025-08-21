import { useEffect, useState } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 glass-card transition-all duration-300 ${
        scrolled ? 'bg-black/90' : 'bg-white/5'
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text" data-testid="text-logo">
            KKR
          </div>
          <div className="hidden md:flex space-x-8">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-home"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleNavClick(e, '#about')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-about"
            >
              About
            </a>
            <a 
              href="#experience" 
              onClick={(e) => handleNavClick(e, '#experience')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-experience"
            >
              Experience
            </a>
            <a 
              href="#dsa-skills" 
              onClick={(e) => handleNavClick(e, '#dsa-skills')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-dsa-skills"
            >
              DSA Skills
            </a>
            <a 
              href="#projects" 
              onClick={(e) => handleNavClick(e, '#projects')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-projects"
            >
              Projects
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hover:text-purple-400 transition-colors"
              data-testid="link-contact"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
