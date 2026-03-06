import { useState, useEffect, FormEvent, ChangeEvent, MouseEvent } from "react";
import { PortfolioData, Project, Growth } from "../types";
import { Save, Plus, Trash2, Image as ImageIcon, X, ChevronUp, ChevronDown } from "lucide-react";

interface AdminProps {
  data: PortfolioData;
  onUpdate: (newData: PortfolioData) => void;
  onClose: () => void;
}

export default function Admin({ data, onUpdate, onClose }: AdminProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"settings" | "projects" | "skills" | "growth">("settings");
  
  const [settings, setSettings] = useState(data.settings);
  const [projects, setProjects] = useState(data.projects);
  const [skills, setSkills] = useState(data.skills);
  const [growth, setGrowth] = useState(data.growth);

  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; message: string; onConfirm: () => void } | null>(null);
  const [alertDialog, setAlertDialog] = useState<{ isOpen: boolean; message: string } | null>(null);

  useEffect(() => {
    setSettings(data.settings);
    setProjects(data.projects);
    setSkills(data.skills);
    setGrowth(data.growth);
  }, [data]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === "2222") {
      setIsAuthenticated(true);
    } else {
      setAlertDialog({ isOpen: true, message: "비밀번호가 틀렸습니다." });
    }
  };

  const saveSetting = (key: string, value: string) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onUpdate({ ...data, settings: newSettings });
  };

  const handleProjectSubmit = async (e: FormEvent, project: Project, file: File | undefined, index: number) => {
    e.preventDefault();
    try {
      let thumbnail = project.thumbnail;
      if (file) {
        // In a real app, we would upload the file. Here we use a data URL.
        thumbnail = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      }

      const newProject = { ...project, thumbnail, id: project.id || Date.now() };
      const newProjects = [...projects];
      newProjects[index] = newProject;
      
      setProjects(newProjects);
      onUpdate({ ...data, projects: newProjects });
      setAlertDialog({ isOpen: true, message: "프로젝트가 성공적으로 저장되었습니다." });
    } catch (error) {
      console.error("Error saving project:", error);
      setAlertDialog({ isOpen: true, message: "프로젝트 저장 중 오류가 발생했습니다." });
    }
  };

  const deleteProject = (index: number) => {
    setConfirmDialog({
      isOpen: true,
      message: "정말 삭제하시겠습니까?",
      onConfirm: () => {
        const newProjects = [...projects];
        newProjects.splice(index, 1);
        setProjects(newProjects);
        onUpdate({ ...data, projects: newProjects });
        setConfirmDialog(null);
        setAlertDialog({ isOpen: true, message: "프로젝트가 삭제되었습니다." });
      }
    });
  };

  const reorderProject = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === projects.length - 1) return;

    const newProjects = [...projects];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    [newProjects[index], newProjects[swapIndex]] = [newProjects[swapIndex], newProjects[index]];
    
    setProjects(newProjects);
    onUpdate({ ...data, projects: newProjects });
  };

  const saveSkills = (newSkills: string[]) => {
    setSkills(newSkills);
    onUpdate({ ...data, skills: newSkills });
    setAlertDialog({ isOpen: true, message: "스킬이 저장되었습니다." });
  };

  const saveGrowth = (item: Growth) => {
    const newGrowthItem = { ...item, id: item.id || Date.now() };
    let newGrowth;
    if (item.id) {
      newGrowth = growth.map(g => g.id === item.id ? newGrowthItem : g);
    } else {
      newGrowth = [...growth, newGrowthItem];
    }
    setGrowth(newGrowth);
    onUpdate({ ...data, growth: newGrowth });
  };

  const deleteGrowth = (id: number) => {
    setConfirmDialog({
      isOpen: true,
      message: "정말 삭제하시겠습니까?",
      onConfirm: () => {
        const newGrowth = growth.filter(g => g.id !== id);
        setGrowth(newGrowth);
        onUpdate({ ...data, growth: newGrowth });
        setConfirmDialog(null);
      }
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Admin Login</h2>
            <p className="text-zinc-500 mt-2">관리자 비밀번호를 입력하세요.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-white transition-colors"
              placeholder="Password"
              autoFocus
            />
            <button className="w-full py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors">
              Login
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="w-full py-3 text-zinc-500 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      <header className="px-8 py-6 border-b border-zinc-900 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <h2 className="text-xl font-bold">Portfolio Admin</h2>
          <nav className="flex gap-4">
            {(["settings", "projects", "skills", "growth"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab ? "bg-white text-black" : "text-zinc-500 hover:text-white"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-zinc-900 rounded-full transition-colors">
          <X size={24} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          {activeTab === "settings" && (
            <div className="space-y-12">
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-zinc-400 uppercase tracking-widest">Hero Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-zinc-500 mb-2">Title</label>
                    <textarea
                      value={settings.hero_title || ""}
                      onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
                      onBlur={() => saveSetting("hero_title", settings.hero_title)}
                      className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl h-32"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-zinc-500 mb-2">Subtitle</label>
                    <input
                      type="text"
                      value={settings.hero_subtitle || ""}
                      onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
                      onBlur={() => saveSetting("hero_subtitle", settings.hero_subtitle)}
                      className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-lg font-bold text-zinc-400 uppercase tracking-widest">About Section</h3>
                
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div>
                    <label className="block text-sm text-zinc-500 mb-2">Name</label>
                      <input
                        type="text"
                        value={settings.name || ""}
                        onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                        onBlur={() => saveSetting("name", settings.name)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Birthdate</label>
                      <input
                        type="text"
                        value={settings.birthdate || ""}
                        onChange={(e) => setSettings({ ...settings, birthdate: e.target.value })}
                        onBlur={() => saveSetting("birthdate", settings.birthdate)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Email</label>
                      <input
                        type="text"
                        value={settings.email || ""}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        onBlur={() => saveSetting("email", settings.email)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Phone</label>
                      <input
                        type="text"
                        value={settings.phone || ""}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        onBlur={() => saveSetting("phone", settings.phone)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Location</label>
                      <input
                        type="text"
                        value={settings.location || ""}
                        onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                        onBlur={() => saveSetting("location", settings.location)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Instagram URL</label>
                      <input
                        type="text"
                        value={settings.instagram || ""}
                        onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                        onBlur={() => saveSetting("instagram", settings.instagram)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-zinc-500 mb-2">Behance URL</label>
                      <input
                        type="text"
                        value={settings.behance || ""}
                        onChange={(e) => setSettings({ ...settings, behance: e.target.value })}
                        onBlur={() => saveSetting("behance", settings.behance)}
                        className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl"
                      />
                    </div>
                  </div>
                <div>
                  <label className="block text-sm text-zinc-500 mb-2">About Narrative</label>
                  <textarea
                    value={settings.about_text || ""}
                    onChange={(e) => setSettings({ ...settings, about_text: e.target.value })}
                    onBlur={() => saveSetting("about_text", settings.about_text)}
                    className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl h-64"
                  />
                </div>
              </section>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-8">
              <button
                onClick={() => setProjects([{ title: "", thumbnail: "", video_url: "", concept: "", visual_direction: "", process: "", learned: "", feedback: "", category: "ALL" }, ...projects])}
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors"
              >
                <Plus size={18} /> Add Project
              </button>

              <div className="space-y-12">
                {projects.map((project, idx) => (
                  <div key={project.id || `new-${idx}`} className="relative">
                    <div className="absolute -left-12 top-0 flex flex-col gap-2">
                      <button 
                        onClick={() => reorderProject(idx, "up")}
                        disabled={idx === 0}
                        className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-500 hover:text-white disabled:opacity-0 transition-all"
                      >
                        <ChevronUp size={16} />
                      </button>
                      <button 
                        onClick={() => reorderProject(idx, "down")}
                        disabled={idx === projects.length - 1}
                        className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-500 hover:text-white disabled:opacity-0 transition-all"
                      >
                        <ChevronDown size={16} />
                      </button>
                    </div>
                    {/* @ts-ignore */}
                    <ProjectForm 
                      project={project} 
                      onSave={(e, p, f) => handleProjectSubmit(e, p, f, idx)} 
                      onDelete={() => deleteProject(idx)} 
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-8">
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Skills Management</h3>
                  <button 
                    onClick={() => saveSkills(skills)} 
                    className="p-3 bg-white text-black rounded-xl hover:bg-zinc-200 transition-colors"
                  >
                    <Save size={20} />
                  </button>
                </div>
                <div>
                  <label className="block text-sm text-zinc-500 mb-2">
                    Enter skills separated by commas (e.g. Blender, C4D, Octane)
                  </label>
                  <textarea
                    value={skills.join(", ")}
                    onChange={(e) => {
                      const value = e.target.value;
                      const newSkills = value.split(",").map(s => s.trim());
                      setSkills(newSkills);
                    }}
                    placeholder="e.g. Cinema 4D, Blender, Octane Render, After Effects"
                    className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-48 text-lg leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "growth" && (
            <div className="space-y-8">
              <button
                onClick={() => setGrowth([{ title: "", content: "" }, ...growth])}
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors"
              >
                <Plus size={18} /> Add Growth Story
              </button>

              <div className="space-y-6">
                {growth.map((item, idx) => (
                  <div key={item.id || `new-${idx}`} className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const newGrowth = [...growth];
                          newGrowth[idx].title = e.target.value;
                          setGrowth(newGrowth);
                        }}
                        placeholder="Title (e.g. ① 감각의 출발점)"
                        className="text-xl font-bold bg-transparent border-none focus:ring-0 p-0 w-full"
                      />
                        <div className="flex gap-2">
                          <button onClick={() => saveGrowth(item)} className="p-2 text-zinc-400 hover:text-white transition-colors">
                            <Save size={20} />
                          </button>
                          <button 
                            onClick={() => {
                              if (item.id) {
                                deleteGrowth(item.id);
                              } else {
                                const newGrowth = [...growth];
                                newGrowth.splice(idx, 1);
                                setGrowth(newGrowth);
                              }
                            }} 
                            className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                    </div>
                    <textarea
                      value={item.content}
                      onChange={(e) => {
                        const newGrowth = [...growth];
                        newGrowth[idx].content = e.target.value;
                        setGrowth(newGrowth);
                      }}
                      placeholder="Content"
                      className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-32"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Custom Alert Dialog */}
      {alertDialog && alertDialog.isOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl max-w-sm w-full space-y-6 text-center">
            <p className="text-lg font-medium">{alertDialog.message}</p>
            <button 
              onClick={() => setAlertDialog(null)} 
              className="w-full py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors"
            >
              확인
            </button>
          </div>
        </div>
      )}

      {/* Custom Confirm Dialog */}
      {confirmDialog && confirmDialog.isOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl max-w-sm w-full space-y-6 text-center">
            <p className="text-lg font-medium">{confirmDialog.message}</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setConfirmDialog(null)} 
                className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-colors"
              >
                취소
              </button>
              <button 
                onClick={confirmDialog.onConfirm} 
                className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectForm({ project, onSave, onDelete }: { project: Project; onSave: (e: FormEvent, p: Project, f?: File) => void; onDelete: () => void; key?: any }) {
  const [localProject, setLocalProject] = useState(project);
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState(project.thumbnail);

  useEffect(() => {
    setLocalProject(project);
    setPreview(project.thumbnail);
  }, [project]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleRemoveImage = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPreview("");
    setFile(undefined);
    setLocalProject({ ...localProject, thumbnail: "" });
  };

  return (
    <form onSubmit={(e) => onSave(e, localProject, file)} className="p-8 bg-zinc-900 border border-zinc-800 rounded-3xl space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-4">
          <input
            type="text"
            value={localProject.title || ""}
            onChange={(e) => setLocalProject({ ...localProject, title: e.target.value })}
            placeholder="Project Title"
            className="text-2xl font-bold bg-transparent border-none focus:ring-0 p-0 w-full"
          />
          <div className="flex gap-4">
            <input
              type="text"
              value={localProject.video_url || ""}
              onChange={(e) => setLocalProject({ ...localProject, video_url: e.target.value })}
              placeholder="Video Link (YouTube or Direct URL)"
              className="flex-1 p-3 bg-black/30 border border-zinc-800 rounded-xl text-sm"
            />
            <select
              value={localProject.category || "ALL"}
              onChange={(e) => setLocalProject({ ...localProject, category: e.target.value })}
              className="p-3 bg-black/30 border border-zinc-800 rounded-xl text-sm text-zinc-400"
            >
              <option value="ALL">ALL</option>
              <option value="3D">3D</option>
              <option value="AI">AI</option>
              <option value="3D/AI">3D/AI</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2 ml-4">
          <button type="submit" className="p-3 bg-white text-black rounded-xl hover:bg-zinc-200 transition-colors">
            <Save size={20} />
          </button>
          <button 
            type="button" 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete();
            }} 
            className="p-3 bg-zinc-800 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8">
        <div className="space-y-4">
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-zinc-800 group">
            {preview ? (
              <>
                <img src={preview} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button 
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full transition-colors z-20 opacity-0 group-hover:opacity-100"
                  title="Remove Image"
                >
                  <Trash2 size={16} />
                </button>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-zinc-600">
                <ImageIcon size={32} />
                <span className="text-xs mt-2">No Image</span>
              </div>
            )}
            <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer z-10">
              <input type="file" onChange={handleFileChange} className="hidden" accept="image/*" />
              <span className="text-sm font-bold">Change Image</span>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <textarea
            value={localProject.concept || ""}
            onChange={(e) => setLocalProject({ ...localProject, concept: e.target.value })}
            placeholder="Concept"
            className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-24 text-sm"
          />
          <textarea
            value={localProject.visual_direction || ""}
            onChange={(e) => setLocalProject({ ...localProject, visual_direction: e.target.value })}
            placeholder="Visual Direction"
            className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-24 text-sm"
          />
          <textarea
            value={localProject.process || ""}
            onChange={(e) => setLocalProject({ ...localProject, process: e.target.value })}
            placeholder="Process"
            className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-24 text-sm"
          />
          <textarea
            value={localProject.learned || ""}
            onChange={(e) => setLocalProject({ ...localProject, learned: e.target.value })}
            placeholder="What I Learned"
            className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-24 text-sm"
          />
          <textarea
            value={localProject.feedback || ""}
            onChange={(e) => setLocalProject({ ...localProject, feedback: e.target.value })}
            placeholder="Feedback"
            className="w-full p-4 bg-black/30 border border-zinc-800 rounded-xl h-24 text-sm"
          />
        </div>
      </div>
    </form>
  );
}
