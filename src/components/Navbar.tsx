import { motion } from "motion/react";

interface NavbarProps {
  onScrollTo: (id: string) => void;
}

export default function Navbar({ onScrollTo }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center bg-[#1a1a1a]/80 backdrop-blur-md border-b border-white/5"
    >
      <div 
        className="text-lg font-bold tracking-tighter cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        RESUME
      </div>
      
      <div className="flex gap-8">
        {["WORK", "ABOUT"].map((item) => (
          <button
            key={item}
            onClick={() => onScrollTo(item.toLowerCase())}
            className="text-xs font-medium tracking-widest text-zinc-400 hover:text-white transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
