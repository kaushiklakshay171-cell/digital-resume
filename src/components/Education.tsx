import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            My <span className="text-gradient">Education</span>
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <GraduationCap size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-brand-purple font-bold text-lg">
                    Specialization: Artificial Intelligence & Data Science
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm font-medium text-white/60 whitespace-nowrap">
                  <Calendar size={16} /> 2023 - Present
                </div>
              </div>

              <div className="space-y-6 text-white/70">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 rounded-lg bg-brand-blue/10 text-brand-blue">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">OSGU (OM Sterling Global University)</h4>
                    <p className="text-sm">Hisar, Haryana, India</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Relevant Coursework</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      "Introduction to AI & ML",
                      "Data Structures & Algorithms",
                      "Database Management Systems",
                      "Statistical Methods for Data Science",
                      "Web Technologies",
                      "Python for Data Science"
                    ].map((course) => (
                      <div key={course} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                        {course}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
