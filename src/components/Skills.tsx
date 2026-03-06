import { motion } from "motion/react";
import { Skill } from "../types";

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="mb-16">
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-4">Expertise</h2>
        <h3 className="text-4xl font-bold">기술적 확장</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id || index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-10 rounded-3xl bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-colors"
          >
            <h4 className="text-xl font-bold mb-6 text-white">{skill.category}</h4>
            <div className="space-y-4">
              {skill.items.split('\n').map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 mt-2 flex-shrink-0" />
                  <p className="text-zinc-400 font-light leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
