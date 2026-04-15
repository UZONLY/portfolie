import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import TechCanvas from "./components/TechCanvas";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaRocket, FaRobot, FaGlobe, FaLinkedin, FaTelegramPlane } from "react-icons/fa";

function App() {
  const tiltEffect: any = {
    whileHover: { scale: 1.02, rotateY: 5, rotateX: 5 },
    transition: { type: "spring", stiffness: 300 }
  };

  return (
    <div className="relative min-h-screen bg-deep-dark text-white selection:bg-cyan-vibrant/30">
      <ParticleBackground />
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 relative overflow-hidden">
           <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-vibrant/10 rounded-full blur-[120px] animate-pulse"></div>
           <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-vibrant/10 rounded-full blur-[120px] animate-pulse"></div>

           <div className="z-10 text-center max-w-4xl">
              <motion.h2
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, letterSpacing: "0.2em" }}
                transition={{ duration: 1 }}
                className="text-cyan-vibrant font-mono mb-4 text-xs md:text-sm uppercase"
              >
                Innovating the Future of Tech
              </motion.h2>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-6xl md:text-8xl font-black mb-4 tracking-tighter uppercase"
              >
                OTABULLAYEV <br/>
                <span className="bg-gradient-to-r from-cyan-vibrant via-white to-purple-vibrant bg-clip-text text-transparent">SHODIYOR</span>
              </motion.h1>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl font-light text-gray-400 mb-8 tracking-widest"
              >
                FULL-STACK WEB & MOBILE DEVELOPER
              </motion.h3>

              <TechCanvas />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8"
              >
                <a
                  href="#projects"
                  className="group relative px-10 py-4 rounded-full font-bold overflow-hidden"
                >
                  <span className="absolute inset-0 border-2 border-cyan-vibrant rounded-full group-hover:bg-cyan-vibrant transition-all duration-300"></span>
                  <span className="relative text-cyan-vibrant group-hover:text-deep-dark transition-colors duration-300">View My Work</span>
                </a>
                <a
                  href="#contact"
                  className="px-10 py-4 rounded-full bg-gradient-to-r from-cyan-vibrant to-purple-vibrant text-white font-bold hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  Get In Touch
                </a>
              </motion.div>
           </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-32 px-4 relative">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black italic">ABOUT ME</h2>
              <div className="h-px bg-gradient-to-r from-cyan-vibrant to-transparent flex-grow ml-8"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-gray-400 text-xl mb-8 leading-relaxed font-light">
                  I am a visionary <span className="text-cyan-vibrant font-medium text-white">Full-Stack Developer</span> born on March 18, 2009. My age is my strength—it means I grew up with the very technologies I now master.
                </p>
                <div className="space-y-6">
                   <div className="flex gap-4 p-4 glass rounded-2xl border-l-4 border-cyan-vibrant">
                      <div className="text-cyan-vibrant pt-1"><FaRocket size={20}/></div>
                      <p className="text-gray-300 italic">"I don't just write code; I architect experiences that bridge the gap between imagination and reality."</p>
                   </div>
                   <p className="text-gray-400 leading-relaxed">
                     From high-performance mobile apps in Flutter to scalable enterprise backends, I bring a level of passion and expertise that defies my years. My journey is one of continuous evolution, always seeking the next frontier in technology.
                   </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-vibrant to-purple-vibrant rounded-3xl opacity-20 blur-2xl group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative glass aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                   <div className="w-full h-full flex flex-col items-center justify-center bg-white/5 space-y-4">
                      <div className="w-24 h-24 border-2 border-dashed border-cyan-vibrant/50 rounded-full animate-spin-slow"></div>
                      <span className="text-gray-500 font-mono tracking-widest uppercase text-xs">Awaiting Visual Core</span>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-32 px-4 bg-white/5 relative">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-4 opacity-10 absolute top-0 left-1/2 -translate-x-1/2 select-none tracking-[0.2em]">SKILLS</h2>
              <h2 className="text-4xl md:text-5xl font-bold relative z-10">Technical Mastery</h2>
              <p className="text-cyan-vibrant font-mono mt-4 uppercase tracking-widest text-xs">Precision & Innovation</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Frontend",
                  skills: ["React / Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
                  color: "border-cyan-vibrant",
                  shadow: "shadow-[0_0_30px_rgba(0,255,255,0.1)]",
                  icon: <FaGlobe className="text-cyan-vibrant" size={30}/>
                },
                {
                  title: "Backend",
                  skills: ["Node.js", "Python / AI", "PostgreSQL", "REST APIs"],
                  color: "border-purple-vibrant",
                  shadow: "shadow-[0_0_30px_rgba(188,19,254,0.1)]",
                  icon: <FaRobot className="text-purple-vibrant" size={30}/>
                },
                {
                  title: "Mobile",
                  skills: ["Flutter", "Dart", "Firebase", "Cross-Platform"],
                  color: "border-cyan-vibrant",
                  shadow: "shadow-[0_0_30px_rgba(0,255,255,0.1)]",
                  icon: <FaRocket className="text-cyan-vibrant" size={30}/>
                }
              ].map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`glass p-10 rounded-[2.5rem] border-t-4 ${cat.color} ${cat.shadow} hover:-translate-y-2 transition-transform duration-500`}
                >
                  <div className="mb-8">{cat.icon}</div>
                  <h3 className="text-2xl font-bold mb-8 tracking-tight">{cat.title}</h3>
                  <div className="space-y-4">
                    {cat.skills.map((s) => (
                      <div key={s} className="flex items-center gap-3">
                        <div className={`w-1.5 h-1.5 rounded-full ${cat.color.replace('border-', 'bg-')}`}></div>
                        <span className="text-gray-400 font-medium">{s}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-32 px-4">
          <div className="max-w-6xl mx-auto">
             <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                <div>
                   <h2 className="text-5xl md:text-6xl font-black mb-4">SELECTED <br/> WORKS</h2>
                   <p className="text-gray-500 font-mono">Proof of concept & execution</p>
                </div>
                <div className="text-right hidden md:block">
                   <span className="text-8xl font-black text-white/5">03</span>
                </div>
             </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {[
                {
                  title: "CosmosTV",
                  desc: "A high-speed mobile application built with Flutter for seamless media streaming.",
                  tags: ["Flutter", "Dart", "Firebase"],
                  gradient: "from-cyan-vibrant/20"
                },
                {
                  title: "300+ Telegram & AI Bots",
                  desc: "Complex multi-bot system for business automation with advanced logic and AI integration.",
                  tags: ["Node.js", "Python", "REST API"],
                  gradient: "from-purple-vibrant/20"
                },
                {
                  title: "Full-Stack Web Apps",
                  desc: "Over 3 complex web applications with modular full-stack architectures and high performance.",
                  tags: ["React", "PostgreSQL", "Next.js"],
                  gradient: "from-white/10"
                }
              ].map((p, i) => (
                <motion.div
                  key={p.title}
                  {...tiltEffect}
                  className={`relative glass p-10 rounded-[3rem] group cursor-pointer border border-white/5 overflow-hidden`}
                >
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${p.gradient} to-transparent blur-[80px] -mr-32 -mt-32 group-hover:blur-[100px] transition-all`}></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-12">
                      <div className="flex gap-4">
                        <FaGithub size={24} className="text-gray-500 hover:text-cyan-vibrant transition-colors" />
                        <FaExternalLinkAlt size={20} className="text-gray-500 hover:text-cyan-vibrant transition-colors" />
                      </div>
                      <span className="text-xs font-mono text-gray-600">PROJECT_{i+1}</span>
                    </div>
                    <h3 className="text-3xl font-bold mb-4 group-hover:text-cyan-vibrant transition-colors">{p.title}</h3>
                    <p className="text-gray-400 mb-8 text-lg">{p.desc}</p>
                    <div className="flex flex-wrap gap-3">
                      {p.tags.map(t => (
                        <span key={t} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-32 px-4 relative">
           <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="max-w-4xl mx-auto">
            <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               className="text-center mb-16"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8 italic tracking-tight">LET'S CONNECT</h2>
              <p className="text-gray-400 text-xl max-w-xl mx-auto font-light">
                Currently available for selected freelance opportunities and world-class collaborations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[3rem] border border-white/10 relative overflow-hidden"
            >
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-vibrant/20 blur-3xl"></div>
              <form className="grid gap-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-widest text-cyan-vibrant">Identity</label>
                    <input type="text" className="w-full bg-white/5 border-b border-white/20 px-0 py-3 focus:outline-none focus:border-cyan-vibrant transition-colors text-white text-lg placeholder:text-gray-700" placeholder="Your Name"/>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-widest text-cyan-vibrant">Transmission</label>
                    <input type="email" className="w-full bg-white/5 border-b border-white/20 px-0 py-3 focus:outline-none focus:border-cyan-vibrant transition-colors text-white text-lg placeholder:text-gray-700" placeholder="your@email.com"/>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase tracking-widest text-cyan-vibrant">Message Core</label>
                  <textarea rows={4} className="w-full bg-white/5 border-b border-white/20 px-0 py-3 focus:outline-none focus:border-cyan-vibrant transition-colors text-white text-lg resize-none placeholder:text-gray-700" placeholder="Describe the mission..."></textarea>
                </div>
                <button type="submit" className="w-full py-5 rounded-2xl bg-white text-deep-dark font-black text-lg hover:bg-cyan-vibrant transition-all duration-500 shadow-xl">
                   INITIALIZE TRANSMISSION
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <span className="text-xl font-black tracking-tighter">SHODIYOR.</span>
          <p className="text-gray-600 font-mono text-xs uppercase tracking-widest">© {new Date().getFullYear()} DESIGNED & BUILT BY OTABULLAYEV SHODIYOR</p>
          <div className="flex gap-6">
             <a href="#" className="text-gray-400 hover:text-cyan-vibrant transition-colors"><FaGithub size={20}/></a>
             <a href="#" className="text-gray-400 hover:text-cyan-vibrant transition-colors"><FaLinkedin size={20}/></a>
             <a href="#" className="text-gray-400 hover:text-cyan-vibrant transition-colors"><FaTelegramPlane size={20}/></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
