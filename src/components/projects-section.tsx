export default function ProjectsSection() {
  const projects = [
    {
      id: "planitright",
      title: "PlanItRight",
      subtitle: "Event Management System",
      date: "Mar 2024",
      description: "Comprehensive full-stack event management application with secure JWT authentication, RESTful API architecture, and responsive React frontend.",
      technologies: [
        { name: "React", color: "bg-blue-500/20 text-blue-300" },
        { name: "Spring Boot", color: "bg-green-500/20 text-green-300" },
        { name: "MySQL", color: "bg-orange-500/20 text-orange-300" }
      ]
    },
    {
      id: "employee-management",
      title: "Employee Management",
      subtitle: "CRUD Application",
      date: "Jan 2024",
      description: "Comprehensive CRUD application with layered architecture, input validation, and robust exception handling for efficient employee data management.",
      technologies: [
        { name: "Spring Boot", color: "bg-green-500/20 text-green-300" },
        { name: "MySQL", color: "bg-orange-500/20 text-orange-300" }
      ]
    },
    {
      id: "news-monster",
      title: "News-Monster",
      subtitle: "News Aggregator App",
      date: "Aug 2023",
      description: "Dynamic news aggregator application with category-wise filtering and theme toggling using React.js and News API integration.",
      technologies: [
        { name: "React.js", color: "bg-blue-500/20 text-blue-300" },
        { name: "News API", color: "bg-purple-500/20 text-purple-300" }
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 relative" data-testid="section-projects">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-projects-title">
          Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="glass-card p-6 rounded-2xl transition-all duration-500 hover:scale-105 group"
              data-testid={`card-project-${project.id}`}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2" data-testid={`text-project-title-${project.id}`}>
                  {project.title}
                </h3>
                <p className="text-purple-300 mb-4" data-testid={`text-project-subtitle-${project.id}`}>
                  {project.subtitle}
                </p>
                <p className="text-gray-400 text-sm mb-4" data-testid={`text-project-date-${project.id}`}>
                  {project.date}
                </p>
              </div>
              
              <p className="text-gray-300 mb-6" data-testid={`text-project-description-${project.id}`}>
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span 
                    key={tech.name}
                    className={`px-3 py-1 rounded-full text-sm ${tech.color}`}
                    data-testid={`badge-tech-${tech.name.toLowerCase().replace(/\s+/g, '-')}-${project.id}`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <button 
                  className="liquid-btn px-4 py-2 rounded-full text-white text-sm"
                  data-testid={`button-demo-${project.id}`}
                >
                  <i className="fas fa-external-link-alt mr-2"></i>
                  Live Demo
                </button>
                <button 
                  className="glass-card px-4 py-2 rounded-full text-white text-sm"
                  data-testid={`button-code-${project.id}`}
                >
                  <i className="fab fa-github mr-2"></i>
                  Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
