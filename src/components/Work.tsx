import { motion } from "motion/react";
import { Project } from "../types";
import { Play } from "lucide-react";
import { useState } from "react";

interface WorkProps {
  projects: Project[];
}

export default function Work({ projects }: WorkProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "3D", "AI", "3D/AI"];
  const filteredProjects = activeCategory === "ALL" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-4">Works</h2>
          <h3 className="text-4xl font-bold">포트폴리오</h3>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat 
                  ? "bg-white text-black" 
                  : "bg-zinc-900 text-zinc-500 hover:text-white border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id || index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-800 mb-6">
              {project.thumbnail ? (
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-700">
                  <span className="text-sm">No Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <Play size={24} fill="white" />
                </div>
              </div>
            </div>
            <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
            <p className="text-zinc-500 line-clamp-2 font-light">{project.concept}</p>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#1a1a1a]/95 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="max-w-5xl w-full bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/10 my-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              {selectedProject.video_url ? (
                <iframe
                  src={(() => {
                    const url = selectedProject.video_url;
                    if (url.includes('youtube.com/watch?v=')) {
                      return url.replace('watch?v=', 'embed/') + "?autoplay=1&rel=0";
                    }
                    if (url.includes('youtu.be/')) {
                      return url.replace('youtu.be/', 'youtube.com/embed/') + "?autoplay=1&rel=0";
                    }
                    if (url.includes('vimeo.com/')) {
                      return url.replace('vimeo.com/', 'player.vimeo.com/video/') + "?autoplay=1";
                    }
                    return url;
                  })()}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                selectedProject.thumbnail ? (
                  <img src={selectedProject.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-700">
                    <span className="text-sm">No Image</span>
                  </div>
                )
              )}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-10"
              >
                ✕
              </button>
            </div>
            
            <div className="p-8 md:p-16 space-y-16">
              <div className="text-center md:text-left">
                <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">Project</h5>
                <h4 className="text-4xl md:text-5xl font-bold tracking-tight">{selectedProject.title}</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                <div>
                  <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">Concept</h5>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-line font-light text-lg">{selectedProject.concept}</p>
                </div>
                
                <div>
                  <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">Visual Direction</h5>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-line font-light text-lg">{selectedProject.visual_direction}</p>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">Process</h5>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-line font-light text-lg">{selectedProject.process}</p>
                </div>
                
                <div>
                  {selectedProject.learned && (
                    <>
                      <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">What I Learned</h5>
                      <p className="text-zinc-300 leading-relaxed whitespace-pre-line font-light text-lg">{selectedProject.learned}</p>
                    </>
                  )}
                </div>

                {selectedProject.feedback && (
                  <div className="md:col-span-2">
                    <h5 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">Feedback</h5>
                    <p className="text-zinc-300 leading-relaxed whitespace-pre-line font-light text-lg">{selectedProject.feedback}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
