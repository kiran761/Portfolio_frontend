import { 
  SiReact, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiSpring,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPython,
  SiBootstrap,
  SiPostman,
  SiIntellijidea
} from 'react-icons/si';
import { FaJava, FaTools, FaAws, FaCode } from 'react-icons/fa';

export default function TechStackSection() {
  const technologies = [
    // Frontend Technologies
    { name: 'React', icon: SiReact, color: 'text-[#61DAFB]' }, // React blue
    { name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]' }, // JS yellow
    { name: 'HTML5', icon: SiHtml5, color: 'text-[#E34F26]' }, // HTML orange
    { name: 'CSS3', icon: SiCss3, color: 'text-[#1572B6]' }, // CSS blue
    { name: 'Bootstrap', icon: SiBootstrap, color: 'text-[#7952B3]' }, // Bootstrap purple
    
    // Backend Technologies  
    { name: 'Java', icon: FaJava, color: 'text-[#ED8B00]' }, // Java orange
    { name: 'Spring Boot', icon: SiSpring, color: 'text-[#6DB33F]' }, // Spring green
    { name: 'Python', icon: SiPython, color: 'text-[#3776AB]' }, // Python blue
    
    // Databases
    { name: 'MySQL', icon: SiMysql, color: 'text-[#4479A1]' }, // MySQL blue
    { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' }, // MongoDB green
    
    // Tools & Platforms
    { name: 'Git', icon: SiGit, color: 'text-[#F05032]' }, // Git red
    { name: 'GitHub', icon: SiGithub, color: 'text-white' }, // GitHub white
    { name: 'AWS', icon: FaAws, color: 'text-[#FF9900]' }, // AWS orange
    { name: 'VS Code', icon: FaCode, color: 'text-[#007ACC]' }, // VS Code blue
    { name: 'IntelliJ IDEA', icon: SiIntellijidea, color: 'text-[#000000] dark:text-white' }, // IntelliJ black/white
    { name: 'Maven', icon: FaTools, color: 'text-[#C71A36]' }, // Maven red
    { name: 'Postman', icon: SiPostman, color: 'text-[#FF6C37]' }, // Postman orange
  ];

  return (
    <section className="py-20 relative" data-testid="section-tech-stack">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-tech-stack-title">
          Technology Stack
        </h2>
        
        <div className="glass-card p-8 rounded-3xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {technologies.map((tech) => (
              <div 
                key={tech.name}
                className="tech-logo flex flex-col items-center group cursor-pointer"
                data-testid={`tech-${tech.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <tech.icon 
                  className={`text-5xl ${tech.color} mb-2 group-hover:scale-110 transition-all duration-300`} 
                />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
