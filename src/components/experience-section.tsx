export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative" data-testid="section-experience">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-experience-title">
          Experience
        </h2>
        
        <div className="glass-card p-8 md:p-12 rounded-3xl transition-all duration-500 animate-float">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-job-title">
                Full Stack Developer
              </h3>
              <p className="text-xl text-purple-300 mb-2" data-testid="text-company">
                UST Global, Trivandrum
              </p>
              <p className="text-gray-400" data-testid="text-duration">
                Feb 2024 – Present
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="glass-card px-4 py-2 rounded-full text-green-400 border border-green-400/30" data-testid="badge-current-role">
                Current Role
              </span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <i className="fas fa-code text-purple-400 mt-1"></i>
                <p className="text-gray-300" data-testid="text-responsibility-1">
                  Develop and maintain scalable web applications using Java Spring Boot and React
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <i className="fas fa-database text-blue-400 mt-1"></i>
                <p className="text-gray-300" data-testid="text-responsibility-2">
                  Design and implement RESTful APIs with JWT authentication and integrate with MySQL databases
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <i className="fas fa-users text-cyan-400 mt-1"></i>
                <p className="text-gray-300" data-testid="text-responsibility-3">
                  Collaborate with cross-functional teams to deliver responsive frontend features and robust backend services
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <i className="fas fa-search text-green-400 mt-1"></i>
                <p className="text-gray-300" data-testid="text-responsibility-4">
                  Participate in code reviews, agile ceremonies, and continuous integration workflows
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <i className="fas fa-rocket text-orange-400 mt-1"></i>
                <p className="text-gray-300" data-testid="text-responsibility-5">
                  Optimize application performance through efficient coding practices and maintain high code quality standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
