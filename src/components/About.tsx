import { motion } from "motion/react";
import { User, Calendar, Instagram, Globe } from "lucide-react";
import { Growth as GrowthType } from "../types";

interface AboutProps {
  name: string;
  birthdate: string;
  email: string;
  phone: string;
  location: string;
  instagram?: string;
  behance?: string;
  aboutText: string;
  growth: GrowthType[];
  profileImage?: string;
  skills: string[];
}

export default function About({ name, birthdate, email, phone, location, instagram, behance, aboutText, growth, profileImage, skills }: AboutProps) {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-4">About</h2>
        </motion.div>

        <div className="flex flex-col gap-12 w-full max-w-5xl mx-auto">
          {/* Top Row: Personal Info Split */}
          <div className="flex flex-col lg:flex-row justify-between items-start w-full gap-8">
            {/* Left: Name & Birthdate */}
            <div className="flex flex-col items-center text-center gap-2">
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none">{name}</h3>
              <p className="text-zinc-500 tracking-[0.1em] text-base md:text-lg uppercase font-medium">
                {birthdate}
              </p>
            </div>

            {/* Right: Contact Info */}
            <div className="space-y-4 text-zinc-400 flex flex-col items-start text-left">
              <div className="flex items-center gap-4 pb-1">
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                    <Instagram size={20} />
                  </a>
                )}
                {behance && (
                  <a href={behance} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                    <Globe size={20} />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm uppercase tracking-wider font-medium min-w-[60px]">Email</span>
                <div className="h-3 w-[1px] bg-zinc-800" />
                <span className="text-sm md:text-base tracking-wide font-light">{email}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm uppercase tracking-wider font-medium min-w-[60px]">Phone</span>
                <div className="h-3 w-[1px] bg-zinc-800" />
                <span className="text-sm md:text-base tracking-wide font-light">{phone}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm uppercase tracking-wider font-medium min-w-[60px]">Location</span>
                <div className="h-3 w-[1px] bg-zinc-800" />
                <span className="text-sm md:text-base tracking-wide font-light">{location}</span>
              </div>
            </div>
          </div>

          {/* Middle: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full text-left lg:text-justify"
          >
            <div className="text-lg md:text-xl leading-relaxed text-zinc-400 whitespace-pre-line font-light">
              {aboutText}
            </div>
          </motion.div>

          {/* Bottom: Skills */}
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-4">
              <span className="text-sm md:text-base tracking-wide text-zinc-500 shrink-0">Skills</span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm text-zinc-400 whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
