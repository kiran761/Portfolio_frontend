import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function HeroSection() {
  const { toast } = useToast();

  const downloadResume = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/resume/download');
      if (!response.ok) {
        throw new Error('Failed to download resume');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Kiran_Kumar_Reddy_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Resume downloaded successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to download resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDownloadResume = () => {
    downloadResume.mutate();
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden" data-testid="section-hero">
      {/* Floating Code Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 left-16 text-gray-700/30 text-lg animate-pulse" style={{ animationDelay: '0s' }}>
          &lt;/&gt;
        </div>
        <div className="absolute top-48 right-24 text-gray-700/20 text-sm animate-pulse" style={{ animationDelay: '1s' }}>
          {`{ code }`}
        </div>
        <div className="absolute bottom-48 left-24 text-gray-700/25 text-base animate-pulse" style={{ animationDelay: '2s' }}>
          []
        </div>
        <div className="absolute top-72 left-1/3 text-gray-700/15 text-xs animate-pulse" style={{ animationDelay: '1.5s' }}>
          function()
        </div>
        <div className="absolute bottom-72 right-16 text-gray-700/20 text-sm animate-pulse" style={{ animationDelay: '0.5s' }}>
          const
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="glass-card p-12 md:p-20 rounded-3xl transition-all duration-700 animate-slide-up relative overflow-hidden">
          
          {/* Subtle Background Patterns */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute top-12 left-12 w-40 h-40 border border-white rounded-full"></div>
            <div className="absolute bottom-12 right-12 w-32 h-32 border border-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white rounded-full"></div>
          </div>

          <div className="relative z-10 text-center">
            
            {/* Premium Avatar Section */}
            <div className="relative inline-block mb-12">
              {/* Animated Outer Ring */}
              <div className="absolute inset-0 rounded-full">
                <div className="w-36 h-36 rounded-full border-2 border-transparent bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-cyan-500/50 animate-spin" style={{ animationDuration: '4s' }}></div>
              </div>
              
              {/* Middle Ring */}
              <div className="absolute inset-2 rounded-full">
                <div className="w-32 h-32 rounded-full border border-gray-600/50 animate-pulse"></div>
              </div>
              
              {/* Main Avatar */}
              <div className="relative w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-gray-900 via-black to-gray-800 border-2 border-gray-600 flex items-center justify-center group hover:border-white hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
                  KKR
                </div>
              </div>
              
            </div>

            {/* Typography Section */}
            <div className="space-y-10">
              {/* Name */}
              <div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 animate-fade-in" data-testid="text-name">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-white hover:from-blue-400 hover:via-purple-400 hover:to-cyan-400 transition-all duration-1000 cursor-default">
                    Kiran Kumar Reddy
                  </span>
                </h1>
                
                {/* Separator Line with Title */}
                <div className="flex items-center justify-center space-x-6 mb-8">
                  <div className="h-px w-20 bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>
                  <h2 className="text-xl md:text-2xl font-light text-gray-300 tracking-[0.2em] animate-fade-in" data-testid="text-title">
                    FULL STACK DEVELOPER
                  </h2>
                  <div className="h-px w-20 bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed animate-fade-in" data-testid="text-description">
                Crafting <span className="text-blue-400 font-semibold">scalable web applications</span> with Java Spring Boot and React.<br className="hidden md:block" />
                Strong foundation in <span className="text-purple-400 font-semibold">Data Structures & Algorithms</span>.<br className="hidden md:block" />
                Passionate about creating seamless user experiences and robust backend architectures.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-fade-in pt-4">
                <button 
                  onClick={handleDownloadResume}
                  disabled={downloadResume.isPending}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-4 rounded-full text-white font-semibold hover:from-blue-400 hover:to-purple-400 transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                  data-testid="button-download-resume"
                >
                  <i className="fas fa-download mr-3"></i>
                  {downloadResume.isPending ? 'Downloading...' : 'Download Resume'}
                </button>
                
                <a 
                  href="#contact" 
                  onClick={handleContactClick}
                  className="group relative px-12 py-5 font-semibold text-white transition-all duration-500 transform hover:scale-105 overflow-hidden"
                  data-testid="link-connect"
                >
                  <div className="absolute inset-0 bg-white/5 rounded-full border border-gray-600 group-hover:border-white group-hover:bg-white/10 transition-all duration-500"></div>
                  <div className="relative">
                    Let's Connect
                    <i className="fas fa-arrow-right ml-3 group-hover:translate-x-1 transition-transform duration-300"></i>
                  </div>
                </a>
              </div>

              {/* Enhanced Social Links */}
              <div className="flex justify-center space-x-8 pt-8">
                <a 
                  href="https://linkedin.com/in/kiranrangayagari" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative p-4 transition-all duration-300"
                  data-testid="link-linkedin"
                >
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 rounded-full scale-0 group-hover:scale-100 transition-all duration-300"></div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-blue-400/50 rounded-full transition-all duration-300"></div>
                  <i className="fab fa-linkedin text-2xl text-gray-400 group-hover:text-blue-400 transition-all duration-300 relative z-10 group-hover:scale-110"></i>
                </a>
                <a 
                  href="https://github.com/kiran761" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative p-4 transition-all duration-300"
                  data-testid="link-github"
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-all duration-300"></div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-white/50 rounded-full transition-all duration-300"></div>
                  <i className="fab fa-github text-2xl text-gray-400 group-hover:text-white transition-all duration-300 relative z-10 group-hover:scale-110"></i>
                </a>
                <a 
                  href="https://leetcode.com/u/rkirankumar176" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative p-4 transition-all duration-300"
                  data-testid="link-leetcode"
                >
                  <div className="absolute inset-0 bg-orange-600/0 group-hover:bg-orange-600/20 rounded-full scale-0 group-hover:scale-100 transition-all duration-300"></div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-orange-400/50 rounded-full transition-all duration-300"></div>
                  <i className="fas fa-code text-2xl text-gray-400 group-hover:text-orange-400 transition-all duration-300 relative z-10 group-hover:scale-110"></i>
                </a>
                <a 
                  href="mailto:rkirankumar761@gmail.com" 
                  className="group relative p-4 transition-all duration-300"
                  data-testid="link-email"
                >
                  <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/20 rounded-full scale-0 group-hover:scale-100 transition-all duration-300"></div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-red-400/50 rounded-full transition-all duration-300"></div>
                  <i className="fas fa-envelope text-2xl text-gray-400 group-hover:text-red-400 transition-all duration-300 relative z-10 group-hover:scale-110"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
