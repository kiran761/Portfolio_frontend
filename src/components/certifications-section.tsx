export default function CertificationsSection() {
  const certifications = [
    {
      id: "aws-developer",
      title: "AWS Certified Developer",
      subtitle: "Associate (DVA-C02)",
      organization: "Amazon Web Services",
      icon: "fab fa-aws",
      iconColor: "text-orange-400"
    },
    {
      id: "full-stack-gsdc",
      title: "Full Stack Developer",
      subtitle: "GSDC Certified",
      organization: "Global Skill Development Council",
      icon: "fas fa-code",
      iconColor: "text-blue-400"
    },
    {
      id: "cisco-aicte",
      title: "CISCO AICTE",
      subtitle: "Virtual Internship",
      organization: "Networking Basics & Fundamentals",
      icon: "fas fa-network-wired",
      iconColor: "text-green-400"
    }
  ];

  return (
    <section className="py-20 relative" data-testid="section-certifications">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-certifications-title">
          Certifications
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div 
              key={cert.id}
              className="glass-card p-6 rounded-2xl text-center transition-all duration-500 hover:scale-105"
              data-testid={`card-cert-${cert.id}`}
            >
              <div className="w-20 h-20 mx-auto mb-4 glass-card rounded-full flex items-center justify-center">
                <i className={`${cert.icon} text-3xl ${cert.iconColor}`}></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2" data-testid={`text-cert-title-${cert.id}`}>
                {cert.title}
              </h3>
              <p className="text-purple-300 mb-2" data-testid={`text-cert-subtitle-${cert.id}`}>
                {cert.subtitle}
              </p>
              <p className="text-gray-400 text-sm" data-testid={`text-cert-org-${cert.id}`}>
                {cert.organization}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
