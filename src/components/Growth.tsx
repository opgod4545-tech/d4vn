import { motion } from "motion/react";
import { Growth as GrowthType } from "../types";

interface GrowthProps {
  growth: GrowthType[];
}

export default function Growth({ growth }: GrowthProps) {
  return (
    <section id="growth" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5 overflow-hidden">
      <div className="mb-20">
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-4">Growth</h2>
        <h3 className="text-4xl font-bold text-zinc-900">저는 이렇게 성장하고 있습니다</h3>
      </div>

      <div className="relative">
        {/* Horizontal Line */}
        <div className="absolute top-[11px] left-0 right-0 h-[1px] bg-zinc-300" />
        
        <div className="flex gap-12 overflow-x-auto pb-12 no-scrollbar">
          {growth.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-[300px] relative pt-10"
            >
              {/* Dot */}
              <div className="absolute top-2 left-0 w-2 h-2 rounded-full bg-zinc-900 ring-4 ring-zinc-100" />
              
              <h4 className="text-xl font-bold mb-4 text-zinc-900">{item.title}</h4>
              <p className="text-zinc-600 leading-relaxed whitespace-pre-line font-light text-sm">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
