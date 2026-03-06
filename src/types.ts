export interface Project {
  id?: number;
  title: string;
  thumbnail: string;
  video_url: string;
  concept: string;
  visual_direction: string;
  process: string;
  learned: string;
  feedback: string;
  category: string;
  display_order?: number;
}

export interface Skill {
  id?: number;
  category: string;
  items: string;
}

export interface Growth {
  id?: number;
  title: string;
  content: string;
  display_order?: number;
}

export interface PortfolioData {
  settings: Record<string, string>;
  projects: Project[];
  skills: string[];
  growth: Growth[];
}
