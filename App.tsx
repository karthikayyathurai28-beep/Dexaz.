
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  BarChart3, 
  Store, 
  ChevronUp, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Loader2
} from 'lucide-react';

// --- Types ---
interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

interface Step {
  number: number;
  title: string;
  description: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Approach', href: '#approach' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Clients', href: '#clients' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-deep-blue/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="text-2xl font-extrabold text-white tracking-tighter">DEXAZ</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href} 
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={(e) => handleScroll(e, '#contact')}
                className="bg-neon-pink text-white px-6 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_15px_rgba(255,51,204,0.5)] active:scale-95 transition-all"
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden bg-deep-blue border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="text-white block px-3 py-4 text-base font-medium border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="text-neon-pink block px-3 py-4 text-base font-bold"
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const handleGetStarted = () => {
    document.querySelector('#approach')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-deep-blue text-white min-h-screen flex items-center pt-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-in fade-in slide-in-from-left duration-1000">
          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-6">
            Big data <br />
            <span className="text-white">for big </span><br />
            <span className="text-neon-pink">success</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-lg mb-8 leading-relaxed">
            We help companies comb through big data sets and realize otherwise hidden trends, opportunities and threats to their business.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={handleGetStarted}
              className="bg-neon-pink px-8 py-4 rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(255,51,204,0.6)] active:scale-95 transition-all flex items-center gap-2 group"
            >
              Get Started <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
        <div className="relative animate-in fade-in slide-in-from-right duration-1000">
          <div className="relative w-full aspect-square">
            <div className="absolute top-0 right-0 w-full h-full glass-card rounded-3xl rotate-3 flex items-center justify-center p-8 overflow-hidden group">
                <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-pink-500/20 rounded-2xl relative overflow-hidden">
                   <img 
                    src="https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=800" 
                    alt="Data Visualization" 
                    className="w-full h-full object-cover opacity-60 mix-blend-overlay scale-110 group-hover:scale-125 transition-transform duration-700"
                   />
                   <div className="absolute bottom-8 left-8 right-8 h-32 glass-card rounded-xl border border-white/30 p-4">
                      <div className="flex items-end gap-2 h-full">
                        {[40, 70, 45, 90, 65, 80, 55, 95].map((h, i) => (
                          <div 
                            key={i} 
                            className="flex-1 bg-neon-pink rounded-t-sm animate-pulse" 
                            style={{ height: `${h}%`, animationDelay: `${i * 150}ms` }}
                          ></div>
                        ))}
                      </div>
                   </div>
                </div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-neon-pink rounded-full blur-[100px] opacity-30 animate-pulse"></div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps: Step[] = [
    { number: 1, title: "Business Challenge Review", description: "We help you realize the biggest challenges you're facing." },
    { number: 2, title: "Data Collection and Preparation", description: "Together, we'll collect and format all the relevant data." },
    { number: 3, title: "Data Analysis", description: "We dive deep into the data, and aim to understand the underlying why." },
    { number: 4, title: "Business Implementation", description: "Implementation often happens in phases paired with vigorous testing." }
  ];

  return (
    <section id="approach" className="bg-deep-blue py-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl md:text-7xl font-black mb-16">
          Our <span className="text-neon-pink">approach</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-16">
            {steps.map((step) => (
              <div key={step.number} className="group cursor-default">
                <span className="text-6xl font-black text-neon-pink/20 group-hover:text-neon-pink transition-colors block mb-4">
                  {step.number}
                </span>
                <h3 className="text-2xl font-bold mb-4 group-hover:translate-x-2 transition-transform">{step.title}</h3>
                <p className="text-gray-400 max-w-md leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          <div className="sticky top-32">
             <div className="relative aspect-[3/4] rounded-3xl overflow-hidden glass-card shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600" 
                  alt="Aesthetic Visualization" 
                  className="w-full h-full object-cover grayscale brightness-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-neon-pink/20 mix-blend-color"></div>
                
                <div className="absolute bottom-10 left-10 p-6 glass-card rounded-2xl border border-white/40 w-64 translate-y-1/4 animate-bounce-slow">
                  <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Real-time Activity</p>
                  <div className="flex gap-1 h-12 items-end mb-2">
                    {[3, 6, 4, 8, 5, 7, 9, 3, 5].map((v, i) => (
                      <div key={i} className="flex-1 bg-neon-pink rounded-full" style={{ height: `${v * 10}%` }}></div>
                    ))}
                  </div>
                  <p className="font-bold text-white">$2,015.42</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  return (
    <section id="benefits" className="bg-white py-24 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl md:text-7xl font-black text-deep-blue mb-8">
          How will you <br />
          <span className="text-neon-pink">benefit?</span>
        </h2>
        <p className="text-xl text-gray-600 mb-16 leading-relaxed">
          Understanding the overarching trends of your business and overall market saves you time, money and energy in the long run.
        </p>

        <div className="grid sm:grid-cols-2 gap-12">
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neon-pink group-hover:rotate-6 transition-all shadow-sm group-hover:shadow-lg">
              <BarChart3 size={48} className="text-neon-pink group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-deep-blue mb-2">Reduced costs</h3>
            <p className="text-gray-500">Eliminate wasteful spending through precise data mapping.</p>
          </div>
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-neon-pink group-hover:-rotate-6 transition-all shadow-sm group-hover:shadow-lg">
              <Store size={48} className="text-neon-pink group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-deep-blue mb-2">Market insights</h3>
            <p className="text-gray-500">Stay ahead of competitors with predictive trend analysis.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Clients = () => {
  const logos = [
    { name: 'kirrq', text: 'kirrq' },
    { name: 'ease', icon: <div className="text-3xl font-light">ease</div> },
    { name: 'anno', icon: <div className="flex items-center gap-1"><span className="text-neon-pink font-black text-2xl">//</span><span className="text-2xl font-bold">anno</span></div> },
    { name: 'health line', icon: <div className="flex items-center gap-2"><div className="w-6 h-6 bg-deep-blue rounded-full"></div><span className="text-xs font-black uppercase leading-tight">HEALTH<br/>LINE</span></div> }
  ];

  return (
    <section id="clients" className="bg-gray-50 py-24 border-y border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-deep-blue mb-6">
          We've <span className="text-neon-pink">helped</span> them
        </h2>
        <p className="text-lg text-gray-500 mb-16 max-w-lg mx-auto leading-relaxed">
          Trusted by innovators worldwide to unlock the power of their datasets.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-12">
          {logos.map((logo, i) => (
            <div key={i} className="opacity-60 hover:opacity-100 transition-all grayscale hover:grayscale-0 cursor-default flex justify-center">
               {logo.text ? (
                 <span className="text-3xl font-black text-deep-blue tracking-tighter">{logo.text}</span>
               ) : logo.icon}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const data: Testimonial[] = [
    {
      id: 1,
      name: "John Bjerrand",
      role: "Agricultural Consultant",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      quote: "Lilo's consultants helped us see the big picture with their visualization tools and expertise. We justifies millions in equipment spend."
    },
    {
      id: 2,
      name: "Anna Claudio",
      role: "In-house Supplier Manager",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
      quote: "As the in-house supplier manager, it's sometimes had to understand which manufacturers work best. Lilo's data makes it easy."
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-deep-blue mb-6 leading-tight">
            Happy <br />
            <span className="text-neon-pink">clients</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {data.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center group">
              <div className="mb-8 w-48 h-48 rounded-[40px] overflow-hidden shadow-xl ring-4 ring-gray-50 group-hover:ring-neon-pink/20 transition-all">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-2xl font-bold text-deep-blue mb-1">{item.name}</h3>
              <p className="text-neon-pink font-semibold text-sm mb-6 uppercase tracking-wider">{item.role}</p>
              <p className="text-gray-600 leading-relaxed italic relative px-6">
                <span className="absolute top-0 left-0 text-4xl text-neon-pink opacity-20">"</span>
                {item.quote}
                <span className="absolute bottom-0 right-0 text-4xl text-neon-pink opacity-20">"</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', lastName: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000); // Reset after 5s
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="bg-deep-blue py-24 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-24 relative z-10">
        <div>
          <div className="mb-8 inline-block">
             <div className="w-12 h-12 bg-gradient-to-tr from-pink-500 to-indigo-500 rounded-full blur-[1px] animate-pulse"></div>
          </div>
          <h2 className="text-6xl md:text-8xl font-black mb-8">
            Contact <span className="text-neon-pink">us</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Ready to revolutionize your business with big data? Let's talk.
          </p>

          <div className="relative">
            {status === 'success' ? (
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/20 flex flex-col items-center text-center animate-in zoom-in duration-500">
                <CheckCircle2 size={80} className="text-neon-pink mb-6" />
                <h3 className="text-3xl font-black mb-4">Message Sent!</h3>
                <p className="text-gray-300">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-neon-pink font-bold border-b border-neon-pink pb-1 hover:text-white hover:border-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-widest text-gray-500">Name</label>
                    <input 
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text" 
                      placeholder="Jane" 
                      className="w-full bg-white/5 border-b border-white/20 px-4 py-4 focus:outline-none focus:border-neon-pink transition-colors text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-widest text-gray-500">Last Name</label>
                    <input 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      type="text" 
                      placeholder="Doe" 
                      className="w-full bg-white/5 border-b border-white/20 px-4 py-4 focus:outline-none focus:border-neon-pink transition-colors text-white" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-widest text-gray-500">Email Address*</label>
                  <input 
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email" 
                    placeholder="jane@company.com" 
                    className="w-full bg-white/5 border-b border-white/20 px-4 py-4 focus:outline-none focus:border-neon-pink transition-colors text-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-widest text-gray-500">Message*</label>
                  <textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4} 
                    placeholder="Tell us about your project..." 
                    className="w-full bg-white/5 border-b border-white/20 px-4 py-4 focus:outline-none focus:border-neon-pink transition-colors text-white resize-none"
                  ></textarea>
                </div>
                <button 
                  disabled={status === 'submitting'}
                  className="bg-neon-pink w-full md:w-auto px-12 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(255,51,204,0.6)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <div className="space-y-12 pb-12">
            <div className="group">
              <h4 className="text-neon-pink font-bold text-2xl mb-4 group-hover:translate-x-2 transition-transform">Headquarters</h4>
              <p className="text-xl text-gray-300">
                3721 Single Street <br />
                Quincy, MA 02169
              </p>
            </div>
            <div>
              <h4 className="text-neon-pink font-bold text-2xl mb-4">Availability</h4>
              <div className="flex justify-between max-w-xs text-xl text-gray-300">
                <span>Mon - Fri</span>
                <span>9:00 - 18:00</span>
              </div>
              <div className="flex justify-between max-w-xs text-xl text-gray-300">
                <span>Weekends</span>
                <span>Closed</span>
              </div>
            </div>
            <div>
              <h4 className="text-neon-pink font-bold text-2xl mb-4">Direct Contact</h4>
              <div className="space-y-2">
                <a href="tel:+123456677889" className="text-xl text-gray-300 hover:text-white transition-colors block">+1 (234) 566-77889</a>
                <a href="mailto:hello@dexaz.io" className="text-xl text-gray-300 hover:text-white transition-colors block border-b border-white/20 w-fit">hello@dexaz.io</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-1/2 -right-64 w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[200px] opacity-10 pointer-events-none"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-deep-blue text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mb-8">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-black text-white tracking-tighter">DEXAZ</span>
            <p className="mt-2">&copy; 2024 DEXAZ Big Data Consulting. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 border-t border-white/5 pt-8">
          Crafted for high performance and precision. Built on React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 500) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <button 
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 z-[100] bg-neon-pink text-white p-4 rounded-2xl shadow-2xl transition-all duration-300 active:scale-90 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      aria-label="Back to top"
    >
      <ChevronUp size={24} />
    </button>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-neon-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Approach />
        <Benefits />
        <Clients />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default App;
