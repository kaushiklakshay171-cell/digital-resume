import { motion } from "motion/react";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-4"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/50 max-w-xl"
            >
              My recent works in AI, Data Science, and Web Development.
            </motion.p>
          </div>
        </div>

        <div className="glass rounded-[2.5rem] p-12 text-center border-dashed border-2 border-white/10">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
            <Layers className="text-brand-purple/50" size={40} />
          </div>
          <h3 className="text-2xl font-display font-bold mb-2">Projects Coming Soon</h3>
          <p className="text-white/40 max-w-md mx-auto">
            I'm currently working on some exciting new projects in AI and Data Science. 
            Stay tuned for updates!
          </p>
        </div>
      </div>
    </section>
  );
}
