export default function DSASkillsSection() {
  const dsaTopics = [
    {
      name: "Arrays & Strings",
      problems: 150,
      icon: "fas fa-list",
      color: "text-blue-400"
    },
    {
      name: "Linked Lists",
      problems: 45,
      icon: "fas fa-link",
      color: "text-green-400"
    },
    {
      name: "Trees & Graphs",
      problems: 80,
      icon: "fas fa-project-diagram",
      color: "text-purple-400"
    },
    {
      name: "Dynamic Programming",
      problems: 65,
      icon: "fas fa-chart-line",
      color: "text-yellow-400"
    },
    {
      name: "Sorting & Searching",
      problems: 40,
      icon: "fas fa-search",
      color: "text-red-400"
    },
    {
      name: "Hash Tables",
      problems: 35,
      icon: "fas fa-hashtag",
      color: "text-cyan-400"
    }
  ];

  return (
    <section id="dsa-skills" className="py-20 relative" data-testid="section-dsa-skills">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-dsa-title">
          Data Structures & Algorithms
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="glass-card p-8 rounded-3xl">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className="fas fa-code text-3xl text-orange-400"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2" data-testid="text-leetcode-title">
                LeetCode Profile
              </h3>
              <p className="text-gray-400 mb-6" data-testid="text-leetcode-description">
                Passionate problem solver with expertise in algorithmic thinking and optimization
              </p>
              <a 
                href="https://leetcode.com/u/rkirankumar176" 
                target="_blank" 
                rel="noopener noreferrer"
                className="liquid-btn px-6 py-3 rounded-full text-white font-semibold inline-block hover:scale-105 transition-all duration-300"
                data-testid="link-leetcode-profile"
              >
                <i className="fas fa-external-link-alt mr-2"></i>
                View Profile
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 glass-card rounded-lg">
                <span className="text-gray-300">Problems Solved</span>
                <span className="text-green-400 font-bold text-xl" data-testid="text-problems-solved">300+</span>
              </div>
              <div className="flex justify-between items-center p-4 glass-card rounded-lg">
                <span className="text-gray-300">Contest Rating</span>
                <span className="text-blue-400 font-bold text-xl" data-testid="text-contest-rating">1450+</span>
              </div>
              <div className="flex justify-between items-center p-4 glass-card rounded-lg">
                <span className="text-gray-300">Global Rank</span>
                <span className="text-purple-400 font-bold text-xl" data-testid="text-global-rank">Top 15%</span>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-white mb-6" data-testid="text-expertise-title">
              Problem-Solving Expertise
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {dsaTopics.map((topic) => (
                <div 
                  key={topic.name}
                  className="glass-card p-4 rounded-lg text-center hover:scale-105 transition-all duration-300"
                  data-testid={`card-dsa-${topic.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <i className={`${topic.icon} text-2xl ${topic.color} mb-2`}></i>
                  <h4 className="text-sm font-semibold text-white mb-1" data-testid={`text-topic-${topic.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {topic.name}
                  </h4>
                  <p className="text-xs text-gray-400" data-testid={`text-problems-${topic.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {topic.problems}+ problems
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="glass-card p-8 rounded-3xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4" data-testid="text-problem-solving-approach">
            Problem-Solving Approach
          </h3>
          <div className="grid md:grid-cols-4 gap-6 mt-8">
            <div className="text-center" data-testid="approach-analyze">
              <div className="w-16 h-16 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className="fas fa-eye text-2xl text-blue-400"></i>
              </div>
              <h4 className="font-semibold text-white mb-2">Analyze</h4>
              <p className="text-sm text-gray-400">Break down complex problems into smaller components</p>
            </div>
            <div className="text-center" data-testid="approach-design">
              <div className="w-16 h-16 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className="fas fa-drafting-compass text-2xl text-green-400"></i>
              </div>
              <h4 className="font-semibold text-white mb-2">Design</h4>
              <p className="text-sm text-gray-400">Create efficient algorithms with optimal time complexity</p>
            </div>
            <div className="text-center" data-testid="approach-implement">
              <div className="w-16 h-16 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className="fas fa-code text-2xl text-purple-400"></i>
              </div>
              <h4 className="font-semibold text-white mb-2">Implement</h4>
              <p className="text-sm text-gray-400">Write clean, readable code with proper error handling</p>
            </div>
            <div className="text-center" data-testid="approach-optimize">
              <div className="w-16 h-16 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className="fas fa-tachometer-alt text-2xl text-yellow-400"></i>
              </div>
              <h4 className="font-semibold text-white mb-2">Optimize</h4>
              <p className="text-sm text-gray-400">Refactor solutions for better performance and scalability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}