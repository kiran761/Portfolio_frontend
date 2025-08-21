import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const submitMessage = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success!",
        description: data.message || "Message sent successfully!",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Validation Error", 
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    submitMessage.mutate(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 relative" data-testid="section-contact">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text" data-testid="text-contact-title">
          Let's Connect
        </h2>
        
        <div className="glass-card p-8 md:p-12 rounded-3xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="block text-white font-semibold mb-2">
                  Name *
                </Label>
                <Input 
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="glass-input w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 bg-transparent border-gray-600"
                  placeholder="Your Name"
                  data-testid="input-name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="block text-white font-semibold mb-2">
                  Email *
                </Label>
                <Input 
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="glass-input w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 bg-transparent border-gray-600"
                  placeholder="your.email@example.com"
                  data-testid="input-email"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="subject" className="block text-white font-semibold mb-2">
                Subject
              </Label>
              <Input 
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleInputChange}
                className="glass-input w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 bg-transparent border-gray-600"
                placeholder="Project Discussion"
                data-testid="input-subject"
              />
            </div>
            
            <div>
              <Label htmlFor="message" className="block text-white font-semibold mb-2">
                Message *
              </Label>
              <Textarea 
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                className="glass-input w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 bg-transparent border-gray-600 resize-none"
                placeholder="Tell me about your project..."
                data-testid="textarea-message"
              />
            </div>
            
            <div className="text-center">
              <Button 
                type="submit"
                disabled={submitMessage.isPending}
                className="liquid-btn px-8 py-4 rounded-full text-white font-semibold disabled:opacity-50"
                data-testid="button-send-message"
              >
                <i className="fas fa-paper-plane mr-2"></i>
                {submitMessage.isPending ? 'Sending...' : 'Send Message'}
              </Button>
            </div>
          </form>
          
          <div className="mt-12 text-center">
            <p className="text-gray-300 mb-6" data-testid="text-reach-directly">
              Or reach me directly at:
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href="mailto:rkirankumar761@gmail.com" 
                className="glass-card px-6 py-3 rounded-full hover:scale-105 transition-all duration-300"
                data-testid="link-email-direct"
              >
                <i className="fas fa-envelope mr-2 text-red-400"></i>
                <span>rkirankumar761@gmail.com</span>
              </a>
              <a 
                href="tel:+919347248418" 
                className="glass-card px-6 py-3 rounded-full hover:scale-105 transition-all duration-300"
                data-testid="link-phone-direct"
              >
                <i className="fas fa-phone mr-2 text-green-400"></i>
                <span>+91 9347248418</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
