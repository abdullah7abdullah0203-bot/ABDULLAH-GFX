/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Palette, 
  Video, 
  Layout, 
  Share2, 
  Mail, 
  MessageSquare, 
  ExternalLink, 
  ArrowRight,
  Menu,
  X,
  ArrowLeft,
  CheckCircle2,
  Youtube,
  Facebook
} from "lucide-react";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);
import { useState, useEffect } from "react";

const services = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Creative visual solutions including branding, logos, and marketing materials.",
    longDescription: "I provide comprehensive graphic design services tailored to your brand's unique voice. From initial concept to final delivery, I ensure every pixel serves a purpose. My process involves deep research into your industry and competitors to create designs that truly stand out.",
    icon: <Palette className="w-8 h-8 text-neon-blue" />,
    features: ["Logo & Branding", "Print Design", "Digital Illustrations", "Brand Style Guides"],
    image: "https://picsum.photos/seed/design-detail/1200/600"
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description: "High-quality video production, color grading, and motion graphics.",
    longDescription: "Professional video editing that tells a story. I specialize in cinematic transitions, precise color grading, and engaging motion graphics that keep viewers hooked from start to finish. Whether it's for YouTube, corporate use, or social media, I deliver broadcast-quality results.",
    icon: <Video className="w-8 h-8 text-neon-purple" />,
    features: ["Color Grading", "Sound Design", "Motion Graphics", "4K Rendering"],
    image: "https://picsum.photos/seed/video-detail/1200/600"
  },
  {
    id: "thumbnail-design",
    title: "Thumbnail Design",
    description: "Eye-catching thumbnails designed to boost click-through rates for YouTube.",
    longDescription: "Thumbnails are the most important part of your video's success. I design high-CTR thumbnails that grab attention and spark curiosity. Using psychological triggers and bold design elements, I help your content get the views it deserves.",
    icon: <Layout className="w-8 h-8 text-neon-blue" />,
    features: ["High CTR Layouts", "Custom Typography", "Color Correction", "A/B Testing Ready"],
    image: "https://splendid-purple-fyzpdrpspz.edgeone.app/photo_2026-03-26_08-38-34.jpg"
  },
  {
    id: "social-media-content",
    title: "Social Media Content",
    description: "Engaging designs tailored for TikTok, Instagram, and Facebook growth.",
    longDescription: "In the fast-paced world of social media, you only have seconds to capture attention. I create scroll-stopping content optimized for each platform's unique algorithm and audience behavior, helping you build a loyal community.",
    icon: <Share2 className="w-8 h-8 text-neon-purple" />,
    features: ["TikTok/Reels Editing", "Instagram Carousels", "Facebook Ad Creative", "Content Strategy"],
    image: "https://picsum.photos/seed/social-detail/1200/600"
  },
];

const portfolioItems = [
  { id: 1, title: "Modern Brand Identity", serviceId: "graphic-design", category: "Graphic Design", image: "https://picsum.photos/seed/design1/800/600", type: "image" },
  { id: 2, title: "Cinematic Travel Edit", serviceId: "video-editing", category: "Video Editing", image: "https://picsum.photos/seed/video1/800/600", type: "video" },
  { id: 3, title: "YouTube Gaming Thumbnail", serviceId: "thumbnail-design", category: "Thumbnail", image: "https://splendid-purple-fyzpdrpspz.edgeone.app/photo_2026-03-26_08-38-34.jpg", type: "image" },
  { id: 4, title: "Social Media Campaign", serviceId: "social-media-content", category: "Social Media", image: "https://picsum.photos/seed/social1/800/600", type: "image" },
  { id: 5, title: "Corporate Promo Video", serviceId: "video-editing", category: "Video Editing", image: "https://picsum.photos/seed/video2/800/600", type: "video" },
  { id: 6, title: "Abstract Poster Art", serviceId: "graphic-design", category: "Graphic Design", image: "https://picsum.photos/seed/design2/800/600", type: "image" },
];

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'service'>('home');
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const scrollToSection = (id: string) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const openServiceById = (id: string) => {
    const service = services.find(s => s.id === id);
    if (service) {
      setSelectedService(service);
      setCurrentView('service');
    }
  };

  const goBack = () => {
    setCurrentView('home');
    setSelectedService(null);
  };

  const copyPortfolioLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredPortfolio = portfolioItems.filter(item => 
    activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-purple/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-none bg-dark-bg/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentView('home')}
          >
            <img 
              src="https://stuck-amethyst-pj3fqgkdbq.edgeone.app/photo_2026-03-26_08-38-28.jpg" 
              alt="Abdullah GFX Logo" 
              className="w-10 h-10 rounded-lg object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="text-2xl font-display font-extrabold tracking-tighter">
              ABDULLAH <span className="text-neon-blue">GFX</span>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Services", "Portfolio", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full text-sm font-bold hover:scale-105 transition-transform neon-glow-purple"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-0 right-0 bg-dark-card border-b border-white/10 p-6 flex flex-col gap-4"
            >
              {["About", "Services", "Portfolio", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-lg font-medium text-gray-400 hover:text-white text-left"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
              <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px]" />
              </div>

              <motion.div 
                style={{ opacity, scale }}
                className="relative z-10 text-center px-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 text-xs font-bold tracking-widest uppercase text-neon-blue"
                >
                  Available for Freelance Projects
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter mb-6"
                >
                  Abdullah <span className="text-gradient">GFX</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                  Professional Graphic Designer & Video Editor crafting high-impact visual experiences for brands and creators.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full text-lg font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 neon-glow-purple"
                  >
                    Hire Me <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('portfolio')}
                    className="w-full sm:w-auto px-10 py-4 glass-card rounded-full text-lg font-bold hover:bg-white/10 transition-colors"
                  >
                    View Portfolio
                  </button>
                  <button 
                    onClick={copyPortfolioLink}
                    className="w-full sm:w-auto px-10 py-4 glass-card rounded-full text-lg font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 border border-neon-blue/20"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-neon-blue" />
                        Link Copied!
                      </>
                    ) : (
                      <>
                        <Share2 className="w-5 h-5 text-neon-blue" />
                        Share Portfolio
                      </>
                    )}
                  </button>
                </motion.div>
              </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 px-6 relative">
              <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                    Transforming Ideas into <span className="text-neon-blue">Visual Reality</span>
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-6">
                    I'm a creative professional with a passion for storytelling through design and motion. With years of experience in the digital space, I specialize in creating content that doesn't just look good but drives engagement and results.
                  </p>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    Whether it's a high-energy video edit, a sleek brand identity, or a viral-worthy thumbnail, I bring a unique blend of technical skill and artistic vision to every project.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-4 glass-card rounded-2xl">
                      <div className="text-3xl font-bold text-neon-blue mb-1">500+</div>
                      <div className="text-sm text-gray-500 uppercase tracking-wider">Projects Done</div>
                    </div>
                    <div className="p-4 glass-card rounded-2xl">
                      <div className="text-3xl font-bold text-neon-purple mb-1">100%</div>
                      <div className="text-sm text-gray-500 uppercase tracking-wider">Client Satisfaction</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
                    <img 
                      src="https://picsum.photos/seed/abdullah/800/800" 
                      alt="Abdullah GFX" 
                      className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-neon-purple/30 rounded-full blur-3xl" />
                </motion.div>
              </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 px-6 bg-dark-card/30">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">My <span className="text-neon-purple">Expertise</span></h2>
                  <p className="text-gray-400 max-w-xl mx-auto">Click on any service to view more details and my specialized approach.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {services.map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => openServiceById(service.id)}
                      className="p-8 glass-card rounded-3xl hover:border-neon-blue/50 transition-all group cursor-pointer"
                    >
                      <div className="mb-6 p-3 inline-block rounded-2xl bg-white/5 group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                      <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
                      <div className="flex items-center gap-2 text-sm font-bold text-neon-blue group-hover:translate-x-2 transition-transform">
                        View Details <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Portfolio Section */}
            <section id="portfolio" className="py-24 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-neon-blue">Work</span></h2>
                    <p className="text-gray-400">A selection of my best creative projects.</p>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                    {["All", "Graphic Design", "Video Editing", "Thumbnail", "Social Media"].map((cat) => (
                      <button 
                        key={cat} 
                        onClick={() => setActiveFilter(cat)}
                        className={`px-6 py-2 rounded-full border border-white/10 text-sm font-medium transition-all whitespace-nowrap ${
                          activeFilter === cat 
                            ? "bg-neon-blue text-white border-neon-blue neon-glow-blue" 
                            : "hover:bg-white/5 text-gray-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <motion.div 
                  layout
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredPortfolio.map((item, index) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => openServiceById(item.serviceId)}
                        className="group relative rounded-3xl overflow-hidden glass-card p-0 aspect-video cursor-pointer"
                      >
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                          <div className="text-xs font-bold text-neon-blue uppercase tracking-widest mb-2">{item.category}</div>
                          <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                          <div className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-neon-blue transition-colors">
                            View Details <ExternalLink className="w-4 h-4" />
                          </div>
                        </div>
                        {item.type === 'video' && (
                          <div className="absolute top-4 right-4 p-2 bg-dark-bg/50 backdrop-blur-md rounded-full">
                            <Video className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 px-6 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-[150px] -z-10" />
              
              <div className="max-w-7xl mx-auto">
                <div className="glass-card rounded-[40px] p-8 md:p-16 grid lg:grid-cols-2 gap-16">
                  <div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
                      Let's Create Something <span className="text-gradient">Extraordinary</span>
                    </h2>
                    <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                      Ready to take your brand to the next level? Get in touch today and let's discuss your vision.
                    </p>
                    
                    <div className="space-y-8">
                      <a href="mailto:smabdullah0202@gmail.com" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                          <Mail className="w-6 h-6 text-neon-blue" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 uppercase tracking-wider mb-1">Email Me</div>
                          <div className="text-xl font-bold">smabdullah0202@gmail.com</div>
                        </div>
                      </a>
                      <a href="https://wa.me/01332433959" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
                          <MessageSquare className="w-6 h-6 text-neon-purple" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 uppercase tracking-wider mb-1">WhatsApp</div>
                          <div className="text-xl font-bold">01332433959</div>
                        </div>
                      </a>
                    </div>

                    <div className="mt-12 flex gap-4">
                      <a href="https://tiktok.com/@abdullah999k7" target="_blank" rel="noopener noreferrer" className="p-4 glass-card rounded-2xl hover:text-neon-blue transition-colors">
                        <TikTokIcon className="w-6 h-6" />
                      </a>
                      <a href="https://www.facebook.com/share/18RDS2ybfH/" target="_blank" rel="noopener noreferrer" className="p-4 glass-card rounded-2xl hover:text-neon-blue transition-colors">
                        <Facebook className="w-6 h-6" />
                      </a>
                      <a href="https://www.youtube.com/@abdullah999k7" target="_blank" rel="noopener noreferrer" className="p-4 glass-card rounded-2xl hover:text-neon-blue transition-colors">
                        <Youtube className="w-6 h-6" />
                      </a>
                    </div>
                  </div>

                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Your Name</label>
                        <input type="text" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-neon-blue focus:outline-none transition-colors" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                        <input type="email" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-neon-blue focus:outline-none transition-colors" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Project Type</label>
                      <select className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-neon-blue focus:outline-none transition-colors appearance-none">
                        <option className="bg-dark-card">Graphic Design</option>
                        <option className="bg-dark-card">Video Editing</option>
                        <option className="bg-dark-card">Thumbnail Design</option>
                        <option className="bg-dark-card">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
                      <textarea rows={4} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-neon-blue focus:outline-none transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button className="w-full py-5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl text-lg font-bold hover:scale-[1.02] transition-transform neon-glow-purple">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="service-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="pt-32 pb-24 px-6 min-h-screen"
          >
            <div className="max-w-5xl mx-auto">
              <button 
                onClick={goBack}
                className="flex items-center gap-2 text-gray-400 hover:text-white mb-12 transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Portfolio
              </button>

              {selectedService && (
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                  <div>
                    <div className="mb-8 p-4 inline-block rounded-3xl bg-white/5 neon-glow-blue">
                      {selectedService.icon}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">{selectedService.title}</h1>
                    <p className="text-xl text-gray-400 leading-relaxed mb-10">
                      {selectedService.longDescription}
                    </p>
                    
                    <div className="space-y-4 mb-12">
                      <h3 className="text-xl font-bold mb-6">What's Included:</h3>
                      {selectedService.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-neon-blue" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => scrollToSection('contact')}
                      className="px-10 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full text-lg font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 neon-glow-purple"
                    >
                      Start a Project <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-8">
                    <div className="rounded-[40px] overflow-hidden glass-card p-2 aspect-video">
                      <img 
                        src={selectedService.image} 
                        alt={selectedService.title} 
                        className="w-full h-full object-cover rounded-[32px]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="glass-card rounded-[40px] p-8">
                      <h3 className="text-xl font-bold mb-6">Why Choose Me?</h3>
                      <div className="space-y-6">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-6 h-6 text-neon-blue" />
                          </div>
                          <div>
                            <div className="font-bold mb-1">Fast Delivery</div>
                            <div className="text-sm text-gray-400">Quick turnaround times without compromising on quality.</div>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-6 h-6 text-neon-purple" />
                          </div>
                          <div>
                            <div className="font-bold mb-1">Unlimited Revisions</div>
                            <div className="text-sm text-gray-500">I work until you are 100% satisfied with the result.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('home')}>
            <img 
              src="https://stuck-amethyst-pj3fqgkdbq.edgeone.app/photo_2026-03-26_08-38-28.jpg" 
              alt="Abdullah GFX Logo" 
              className="w-8 h-8 rounded-md object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="text-xl font-display font-extrabold tracking-tighter">
              ABDULLAH <span className="text-neon-blue">GFX</span>
            </div>
          </div>
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Abdullah GFX. All rights reserved.
          </div>
          <div className="flex gap-6 items-center">
            <a href="https://tiktok.com/@abdullah999k7" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-blue transition-colors">
              <TikTokIcon className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/share/18RDS2ybfH/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-blue transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/@abdullah999k7" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-blue transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Share Portfolio</div>
            <div className="flex items-center gap-2 p-2 glass-card rounded-xl border border-white/5">
              <code className="text-xs text-neon-blue bg-dark-bg/50 px-3 py-1 rounded-lg">
                {window.location.hostname}
              </code>
              <button 
                onClick={copyPortfolioLink}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                title="Copy Link"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-neon-blue" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="flex gap-8">
            <button onClick={() => scrollToSection('about')} className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => scrollToSection('about')} className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
