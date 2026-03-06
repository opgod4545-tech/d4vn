import { useState, useEffect } from "react";
import { PortfolioData } from "./types";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Admin from "./components/Admin";
import Navbar from "./components/Navbar";
import { Settings } from "lucide-react";

export default function App() {
  const [data, setData] = useState<PortfolioData | null>(() => {
    const saved = localStorage.getItem("portfolio_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
    return {
      settings: {
        hero_title: "장면을 소비하던 관객에서\n장면을 만드는 사람으로",
        hero_subtitle: "Visual Director & Motion Graphic Designer",
        name: "황다빈",
        birthdate: "2000. 02. 11",
        email: "opgod4455@naver.com",
        phone: "010-5601-7399",
        location: "Seoul, Korea",
        instagram: "https://instagram.com",
        behance: "https://behance.net",
        about_text: "안녕하세요. 비주얼 디렉터 황다빈입니다.\n\n저는 단순히 보기 좋은 영상을 넘어, 명확한 의도와 감각적인 연출이 담긴 장면을 만듭니다.\n\n3D 그래픽과 모션 그래픽을 기반으로 다양한 비주얼 작업을 진행하고 있으며, 새로운 툴과 기술을 배우는 것을 두려워하지 않습니다.",
        profile_image: ""
      },
      projects: [],
      skills: [
        "Cinema 4D", "Blender", "Octane Render", "After Effects", "Premiere Pro", "DaVinci Resolve", "Photoshop", "Illustrator", "Figma"
      ],
      growth: [
        {
          title: "Beginning",
          content: "군 복무 중 3D그래픽에 흥미\n전역 직후 Cinema4D 수강\nOctane 기반 작업 시작"
        },
        {
          title: "Expansion",
          content: "Blender 독학\nDaVinci Resolve로 색보정\n영상디자인·모션그래픽 확장\nAI 툴 실험"
        },
        {
          title: "Now",
          content: "다양한 프로젝트 참여\n새로운 스타일 연구\n비주얼 디렉터로 성장 중"
        }
      ]
    };
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) {
      localStorage.setItem("portfolio_data", JSON.stringify(data));
    }
  }, [data]);

  const handleUpdateData = (newData: PortfolioData) => {
    setData(newData);
  };

  const fetchData = async () => {
    // Simulated fetch for now
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full bg-[#1a1a1a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-[#1a1a1a] text-[#e5e5e5] selection:bg-white selection:text-black">
      <Navbar onScrollTo={scrollTo} />

      {/* Admin Toggle Button */}
      <button
        onClick={() => setIsAdminOpen(true)}
        className="fixed bottom-4 right-4 z-40 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/5 flex items-center justify-center text-zinc-800 hover:text-zinc-600 transition-all"
      >
        <Settings size={14} />
      </button>

      {isAdminOpen && (
        <Admin 
          data={data} 
          onUpdate={handleUpdateData}
          onClose={() => setIsAdminOpen(false)} 
        />
      )}

      <Hero 
        title={data.settings.hero_title} 
        subtitle={data.settings.hero_subtitle} 
        onWorkClick={() => scrollTo("work")}
        onAboutClick={() => scrollTo("about")}
      />

      <Work projects={data.projects} />

      <About 
        name={data.settings.name}
        birthdate={data.settings.birthdate}
        email={data.settings.email}
        phone={data.settings.phone}
        location={data.settings.location}
        instagram={data.settings.instagram}
        behance={data.settings.behance}
        aboutText={data.settings.about_text}
        growth={data.growth}
        profileImage={data.settings.profile_image}
        skills={data.skills}
      />

      <footer className="py-20 px-6 border-t border-zinc-900 text-center">
        <p className="text-zinc-600 text-sm tracking-widest uppercase">
          © {new Date().getFullYear()} HWANG DA BIN. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
