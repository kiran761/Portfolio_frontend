export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative" data-testid="section-about">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-about-title">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass-card p-8 rounded-2xl transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 text-purple-300" data-testid="text-education-title">
              Education Journey
            </h3>
            
            <div className="space-y-6">
              <div className="border-l-4 border-purple-500 pl-6 transition-all duration-300 hover:border-blue-500">
                <h4 className="text-xl font-semibold text-white" data-testid="text-degree">
                  Bachelor of Technology
                </h4>
                <p className="text-purple-300" data-testid="text-specialization">
                  Computer Science (Data Science Specialization)
                </p>
                <p className="text-gray-400" data-testid="text-university">
                  Marri Laxman Reddy Institute of Technology and Management
                </p>
                <p className="text-sm text-gray-500" data-testid="text-degree-details">
                  Sep 2020 – Apr 2024 | CGPA: 8.71/10 (87%)
                </p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-6 transition-all duration-300 hover:border-cyan-500">
                <h4 className="text-xl font-semibold text-white" data-testid="text-intermediate">
                  Intermediate
                </h4>
                <p className="text-blue-300" data-testid="text-subjects">
                  Mathematics, Physics, Chemistry
                </p>
                <p className="text-gray-400" data-testid="text-college">
                  Narayana Junior College, Hyderabad
                </p>
                <p className="text-sm text-gray-500" data-testid="text-intermediate-details">
                  Aug 2018 – Mar 2020 | Percentage: 96.5%
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-8 rounded-2xl transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 text-blue-300" data-testid="text-achievements-title">
              Achievements
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 glass-card rounded-lg hover:scale-105 transition-all duration-300">
                <i className="fas fa-trophy text-yellow-400 text-xl"></i>
                <div>
                  <h4 className="font-semibold" data-testid="text-achievement-1">
                    City Finals Qualifier
                  </h4>
                  <p className="text-sm text-gray-400" data-testid="text-achievement-1-desc">
                    Times NIE Think & Learn Challenge
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 glass-card rounded-lg hover:scale-105 transition-all duration-300">
                <i className="fas fa-code text-orange-400 text-xl"></i>
                <div>
                  <h4 className="font-semibold" data-testid="text-achievement-leetcode">400+ LeetCode Problems</h4>
                  <p className="text-sm text-gray-400" data-testid="text-achievement-leetcode-desc">
                    Top 15% Global Ranking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
