"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Mail, Phone, MapPin, Download, Terminal, Send, Code2, Database, Layout, Sparkles } from "lucide-react";

export default function Portfolio() {
  // Advanced Animations (Vercel TypeScript Proof)
  const fadeUp: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  // Your Real Data
  const projects = [
    {
      title: "AI SaaS Platform",
      description: "Subscription-based platform using Gemini AI for content generation, resume review, and Cloudinary for image processing.",
      tech: ["Next.js", "Gemini AI", "PostgreSQL", "Clerk"],
      live: "https://ai-saas-omega-drab.vercel.app"
    },
    {
      title: "Social Media Ecosystem",
      description: "Real-time networking platform with VoIP calling, social graph, stories, and Redux-driven state management.",
      tech: ["React", "Node.js", "Socket.io", "Redux"],
      github: "YOUR_GITHUB_LINK_HERE",
      live: "https://social-media-opal-one.vercel.app"
    },
    {
      title: "Luxury Hotel Booking",
      description: "Full-stack reservation engine featuring secure authentication, live room availability, and a responsive dashboard.",
      tech: ["MERN Stack", "Tailwind", "JWT"],
      github: "YOUR_GITHUB_LINK_HERE",
      live: "https://pakstay-chi.vercel.app"
    },
    {
      title: "Enterprise Directory Scanner",
      description: "An advanced Node.js utility for deep directory traversal. It recursively counts files, folders, and extracts page metrics from PDFs, Word, XML, Emails, and even from inside compressed ZIP archives. Includes a custom licensing system.",
      tech: ["Node.js", "Recursive Scanning", "ZIP Parsing", "Licensing Auth"],
      link: "#"
    },
    {
      title: "Predictive ML Housing Model",
      description: "Machine learning regression model deployed via Flask to predict real estate prices with high accuracy.",
      tech: ["Python", "Flask", "Scikit-learn", "Pandas"],
    }
  ];

  const skills = [
    { name: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Redux Toolkit"], icon: <Layout className="text-cyan-400" /> },
    { name: "Backend", items: ["Node.js", "Express.js", "Python", "REST APIs"], icon: <Terminal className="text-cyan-400" /> },
    { name: "Database & AI", items: ["MongoDB", "PostgreSQL", "Gemini AI API", "Scikit-learn"], icon: <Database className="text-cyan-400" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden">
      
      {/* Background Grid & Glow Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full md:w-[800px] h-[300px] md:h-[400px] bg-cyan-600/10 blur-[100px] md:blur-[120px] rounded-full -z-10"></div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full border-b border-white/5 bg-black/40 backdrop-blur-xl z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 } as any} animate={{ opacity: 1, x: 0 } as any} className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            <Code2 className="text-cyan-400" size={24} />
            Zain<span className="text-cyan-500">.dev</span>
          </motion.div>
          <motion.a initial={{ opacity: 0, x: 20 } as any} animate={{ opacity: 1, x: 0 } as any} href="#contact" className="text-xs md:text-sm font-medium hover:text-cyan-400 transition-colors border border-white/10 px-4 py-1.5 md:px-5 md:py-2 rounded-full hover:bg-white/5">
            Let's Talk
          </motion.a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 md:px-6 pt-28 md:pt-40 pb-16 md:pb-20">
        
        {/* HERO SECTION */}
        <motion.section initial="hidden" animate="visible" variants={staggerContainer} className="min-h-[60vh] md:min-h-[75vh] flex flex-col justify-center items-start relative">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs md:text-sm font-medium mb-6 md:mb-8">
            <Sparkles size={14} /> Open for new opportunities
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-4xl md:text-8xl font-extrabold text-white tracking-tight mb-4 md:mb-6 leading-tight">
            Building Digital <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Masterpieces.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-base md:text-xl text-neutral-400 max-w-2xl mb-8 md:mb-12 leading-relaxed">
            I'm <span className="text-white font-semibold">Zain Ul Abideen</span>, a MERN Stack Developer specializing in AI integrations, real-time systems, and scalable architectures that solve real-world problems.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 md:gap-5">
            <a href="#projects" className="group relative inline-flex h-12 md:h-14 items-center justify-center overflow-hidden rounded-xl bg-cyan-500 px-8 font-semibold text-neutral-950 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
              Explore My Work
            </a>
            
            <a href="https://drive.google.com/file/d/1u7t_A4U7WZjbXilYpEJ8V2nTjXc1OWNw/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-2 border border-neutral-700 hover:border-cyan-500/50 bg-neutral-900/50 hover:bg-neutral-800 text-white px-8 h-12 md:h-14 rounded-xl transition-all duration-300 backdrop-blur-sm">
              <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
              Download Resume
            </a>
          </motion.div>
        </motion.section>

        {/* SKILLS EXPERTISE */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="py-16 md:py-24">
          <div className="flex items-center gap-4 mb-8 md:mb-12">
            <div className="hidden md:block h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Technical Arsenal</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {skills.map((category, idx) => (
              <div key={idx} className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.04] transition-all duration-300 backdrop-blur-sm group">
                <div className="mb-4 md:mb-6 p-3 md:p-4 rounded-xl bg-black/50 inline-block group-hover:scale-110 transition-transform">{category.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">{category.name}</h3>
                <div className="flex flex-col gap-2 md:gap-3">
                  {category.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm md:text-base text-neutral-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50"></div> {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="py-16 md:py-24">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-10 md:mb-16 md:text-center">
            Featured <span className="text-cyan-400">Projects</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div key={index} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} 
                variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: index * 0.1 } } } as any}
                className="group relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-neutral-900/40 border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-500 flex flex-col justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4 md:mb-6">
                    <div className="p-2.5 md:p-3 bg-black/50 rounded-xl border border-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                      <Terminal size={22} />
                    </div>
                    <div className="flex gap-3 md:gap-4">
                      {project.github && <a href={project.github} target="_blank" className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"><Github size={20} /></a>}
                      {project.live && <a href={project.live} target="_blank" className="p-2 text-neutral-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all"><ExternalLink size={20} /></a>}
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 group-hover:text-cyan-300 transition-colors">{project.title}</h3>
                  {/* Yahan se 'h-20' nikal diya gaya hai taake text mobile par adjust ho jaye */}
                  <p className="text-sm md:text-base text-neutral-400 mb-6 md:mb-8 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-[10px] md:text-xs font-semibold tracking-wider text-cyan-300 bg-cyan-900/30 border border-cyan-500/20 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-20 md:py-32 max-w-4xl mx-auto">
          <div className="p-6 md:p-14 rounded-3xl md:rounded-[2.5rem] bg-gradient-to-br from-neutral-900/80 to-black border border-white/10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 relative z-10">
              <div>
                <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4 md:mb-6">Let's build something <span className="text-cyan-400">great.</span></h3>
                <p className="text-sm md:text-lg text-neutral-400 mb-8 md:mb-10">I'm currently looking for new roles and freelance opportunities. Drop a message!</p>
                
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-center gap-3 md:gap-4 text-neutral-300 group">
                    <div className="p-2.5 md:p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors flex-shrink-0"><Mail size={18} /></div>
                    {/* Yahan 'break-all' aur font-size set kiya gaya hai taake email cut na ho */}
                    <span className="text-sm md:text-lg break-all md:break-normal">zain.dev.contact@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 text-neutral-300 group">
                    <div className="p-2.5 md:p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors flex-shrink-0"><Phone size={18} /></div>
                    <span className="text-sm md:text-lg">03039453569</span>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 text-neutral-300 group">
                    <div className="p-2.5 md:p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors flex-shrink-0"><MapPin size={18} /></div>
                    <span className="text-sm md:text-lg">Lahore, Pakistan</span>
                  </div>
                </div>
              </div>

              <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-4 md:gap-5">
                <input type="hidden" name="access_key" value="2bf1f18b-11e6-4247-a4e8-99217d369a72" />
                
                <input type="text" name="name" required placeholder="Your Name" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 md:px-5 md:py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-neutral-500 transition-all" />
                <input type="email" name="email" required placeholder="Your Email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 md:px-5 md:py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-neutral-500 transition-all" />
                <textarea name="message" required rows={4} placeholder="How can I help you?" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 md:px-5 md:py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-neutral-500 transition-all resize-none"></textarea>
                
                <button type="submit" className="group flex items-center justify-center gap-2 w-full bg-white text-black hover:bg-cyan-400 font-bold text-base md:text-lg px-6 py-3 md:py-4 rounded-xl transition-colors mt-2">
                  Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </motion.section>

      </main>
      
      <footer className="py-6 md:py-8 text-center border-t border-white/5 bg-black/50 backdrop-blur-md">
        <p className="text-neutral-500 text-xs md:text-sm font-medium">
          © {new Date().getFullYear()} Zain Ul Abideen. Built with <span className="text-cyan-500">Next.js</span>.
        </p>
      </footer>
    </div>
  );
}