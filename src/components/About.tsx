import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
              <p>
                Hello! I'm Meenakshi, a dedicated student currently pursuing my 
                <strong> BCA in Artificial Intelligence & Data Science</strong>. 
                My journey into the world of technology is fueled by a deep-seated 
                passion for how data can be transformed into intelligent actions.
              </p>
              <p>
                I thrive at the intersection of logic and creativity. Whether it's 
                developing machine learning models or building responsive web 
                applications, I am always eager to learn and apply new technologies 
                to solve real-world problems.
              </p>
              <p>
                My goal is to contribute to the evolving field of AI by creating 
                solutions that are not only efficient but also ethically sound 
                and user-centric.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl">
                <h4 className="text-3xl font-display font-bold text-brand-blue mb-1">2+</h4>
                <p className="text-sm text-white/50 uppercase tracking-widest font-bold">Years of Learning</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <h4 className="text-3xl font-display font-bold text-brand-purple mb-1">5+</h4>
                <p className="text-sm text-white/50 uppercase tracking-widest font-bold">Innovative Projects</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass p-2">
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" 
                alt="Tech Workspace" 
                className="w-full h-full object-cover rounded-2xl opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl animate-bounce-slow">
              <p className="text-sm font-bold text-white/80">Always Learning</p>
              <p className="text-xs text-white/40 italic">"Data is the new oil"</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
