import { motion } from "motion/react";
import { Code2, Cpu, BarChart3, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: <Code2 className="text-brand-blue" />,
    skills: ["Python", "Java", "HTML", "CSS", "JavaScript"]
  },
  {
    title: "AI & ML",
    icon: <Cpu className="text-brand-purple" />,
    skills: ["Machine Learning Basics", "Neural Networks", "NLP", "Computer Vision"]
  },
  {
    title: "Data Analysis",
    icon: <BarChart3 className="text-brand-blue" />,
    skills: ["Data Visualization", "Statistical Analysis", "SQL", "Pandas/NumPy"]
  },
  {
    title: "Tools",
    icon: <Wrench className="text-brand-purple" />,
    skills: ["Excel", "Power BI", "Git/GitHub", "VS Code"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            A comprehensive toolkit built through academic excellence and hands-on project experience.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                {category.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-white/70 border border-white/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
