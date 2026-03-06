import { motion } from "motion/react";

interface HeroProps {
  title: string;
  subtitle: string;
  onWorkClick: () => void;
  onAboutClick: () => void;
}

export default function Hero({ title, subtitle, onWorkClick, onAboutClick }: HeroProps) {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10"
      >
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] leading-tight whitespace-pre-line mb-8">
          {title.split("\n").map((line, i) => (
            <span key={i} className={i === 0 ? "text-zinc-500 block" : "text-white block"}>
              {line}
            </span>
          ))}
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light">
          {subtitle}
        </p>
        
        <div className="flex flex-col items-center gap-8">
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <button 
              onClick={onWorkClick}
              className="px-4 py-2 text-sm md:text-base font-bold tracking-[0.2em] uppercase text-zinc-500 hover:text-white transition-colors duration-300"
            >
              Work
            </button>
            <div className="w-[1px] h-4 bg-white/20" />
            <button 
              onClick={onAboutClick}
              className="px-4 py-2 text-sm md:text-base font-bold tracking-[0.2em] uppercase text-zinc-500 hover:text-white transition-colors duration-300"
            >
              About
            </button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent" />
      </motion.div>
    </section>
  );
}
