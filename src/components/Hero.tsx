import { motion } from "motion/react";
import { ArrowRight, Brain, Database, Code } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-6"
          >
            Welcome to my world
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-none mb-6">
            I'm <span className="text-gradient">Meenakshi</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 font-light max-w-lg mb-8 leading-relaxed">
            Aspiring AI & Data Science Professional. Crafting intelligent solutions and building modern digital experiences.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-brand-dark rounded-full font-bold flex items-center gap-2 hover:bg-white/90 transition-colors"
            >
              View Projects <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 glass rounded-3xl p-8 aspect-square flex items-center justify-center overflow-hidden">
             <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="glass rounded-2xl p-6 flex flex-col justify-center items-center gap-4 hover:bg-white/10 transition-colors group">
                  <Brain className="text-brand-purple group-hover:scale-110 transition-transform" size={48} />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">AI & ML</span>
                </div>
                <div className="glass rounded-2xl p-6 flex flex-col justify-center items-center gap-4 hover:bg-white/10 transition-colors group">
                  <Database className="text-brand-blue group-hover:scale-110 transition-transform" size={48} />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">Data Science</span>
                </div>
                <div className="glass rounded-2xl p-6 flex flex-col justify-center items-center gap-4 hover:bg-white/10 transition-colors group">
                  <Code className="text-brand-purple group-hover:scale-110 transition-transform" size={48} />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">Web Dev</span>
                </div>
                <div className="glass rounded-2xl p-6 flex flex-col justify-center items-center gap-4 hover:bg-white/10 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">Innovation</span>
                </div>
             </div>
          </div>
          
          {/* Decorative rings */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/5 rounded-full -z-10" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-white/5 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
