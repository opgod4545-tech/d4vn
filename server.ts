import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import Database from "better-sqlite3";
import multer from "multer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("portfolio.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    thumbnail TEXT,
    video_url TEXT,
    concept TEXT,
    visual_direction TEXT,
    process TEXT,
    lighting TEXT,
    render TEXT,
    compositing TEXT,
    learned TEXT,
    feedback TEXT,
    category TEXT DEFAULT 'ALL',
    display_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT,
    items TEXT
  );

  CREATE TABLE IF NOT EXISTS growth (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    display_order INTEGER DEFAULT 0
  );
`);

// Database Migrations
const tableInfo = db.prepare("PRAGMA table_info(projects)").all() as { name: string }[];
const columnNames = tableInfo.map((col) => col.name);

if (!columnNames.includes("lighting")) {
  db.exec("ALTER TABLE projects ADD COLUMN lighting TEXT");
}
if (!columnNames.includes("render")) {
  db.exec("ALTER TABLE projects ADD COLUMN render TEXT");
}
if (!columnNames.includes("compositing")) {
  db.exec("ALTER TABLE projects ADD COLUMN compositing TEXT");
}
if (!columnNames.includes("feedback")) {
  db.exec("ALTER TABLE projects ADD COLUMN feedback TEXT");
}
if (!columnNames.includes("category")) {
  db.exec("ALTER TABLE projects ADD COLUMN category TEXT DEFAULT 'ALL'");
}

// Seed initial data if empty
const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
if (settingsCount.count === 0) {
  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  insertSetting.run("hero_title", "장면을 소비하던 사람에서\n장면을 설계하는 사람으로");
  insertSetting.run("hero_subtitle", "3D와 AI를 통해 새로운 시각적 경험을 탐구하는 신입 디자이너 황다빈 입니다.");
  insertSetting.run("name", "황다빈");
  insertSetting.run("birthdate", "2000. 02. 11");
  insertSetting.run("email", "example@email.com");
  insertSetting.run("phone", "010-0000-0000");
  insertSetting.run("location", "Seoul, Korea");
  insertSetting.run("about_text", `영화와 전시를 좋아하며 다양한 미디어를 접해왔습니다. 특히 장면이 만들어내는 분위기와 연출 방식에 자연스럽게 관심을 갖게 되었습니다.

군 복무 중 3D 그래픽을 접하면서, 그동안 보아왔던 장면들을 직접 구현해볼 수 있다는 점이 흥미롭게 느껴졌습니다. 전역 후 Cinema 4D 수업을 수강하며 본격적으로 3D 작업을 시작했습니다.

이후 Blender와 DaVinci Resolve를 독학하며 모델링뿐 아니라 색보정과 영상 편집까지 작업 범위를 확장했습니다. 영화와 전시에서 받았던 인상을 작업으로 풀어내기 위해 다양한 표현 방식을 시도하고 있습니다.

뉴욕 MoMA에서 접한 AI 기반 전시는 기술이 시각적 표현 방식을 어떻게 확장할 수 있는지 직접 체감하게 해주었습니다. 이 경험을 계기로 AI 툴을 활용한 작업도 꾸준히 실험하고 있습니다.

아직 배워가는 과정에 있지만, 미디어에서 받은 영감을 바탕으로 더 나은 장면을 만들기 위해 계속 작업하고 있습니다.`);
} else {
  const checkBirthdate = db.prepare("SELECT value FROM settings WHERE key = 'birthdate'").get();
  if (!checkBirthdate) {
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("birthdate", "2000. 02. 11");
  }
  // Update email and phone as requested
  db.prepare("UPDATE settings SET value = ? WHERE key = ?").run("opgod4455@naver.com", "email");
  db.prepare("UPDATE settings SET value = ? WHERE key = ?").run("010-5601-7399", "phone");
}

const skillsCount = db.prepare("SELECT COUNT(*) as count FROM skills").get() as { count: number };
if (skillsCount.count === 0) {
  const insertSkill = db.prepare("INSERT INTO skills (category, items) VALUES (?, ?)");
  insertSkill.run("3D Design", "Blender, Cinema 4D + Octane");
  insertSkill.run("Motion & Color", "DaVinci Resolve (분위기 강화 중심 색보정)");
  insertSkill.run("AI & Generative Tools", "Midjourney, Kling (아이디어 확장 및 비주얼 탐색)");
}

const growthCount = db.prepare("SELECT COUNT(*) as count FROM growth").get() as { count: number };
if (growthCount.count === 0) {
  const insertGrowth = db.prepare("INSERT INTO growth (title, content, display_order) VALUES (?, ?, ?)");
  insertGrowth.run("① 감각의 출발점", "영화와 전시를 통해 3D와 모션그래픽에 관심\n분위기와 장면에 끌림", 1);
  insertGrowth.run("② 3D와의 만남", "군 복무 중 3D그래픽에 흥미\n전역 직후 Cinema4D 수강\nOctane 기반 작업 시작", 2);
  insertGrowth.run("③ 확장하는 학습 과정", "Blender 독학\nDaVinci Resolve로 색보정\n영상디자인·모션그래픽 확장\nAI 툴 실험", 3);
  insertGrowth.run("④ 방향성", "뉴욕 MoMA에서 접한 AI 기반 전시는 기술이 단순한 도구가 아닌, 경험을 설계하는 매체가 될 수 있음을 보여주었습니다.\nAI와 3D를 결합해 일상 속 새로운 시각적 경험을 기획하는 디자이너로 성장하고 싶습니다.", 4);
}

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, "public/uploads");
    if (!fs.existsSync(uploadDir)) {
      console.log("Creating upload directory:", uploadDir);
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

  // API Routes
  app.get("/api/portfolio", (req, res) => {
    const settingsRows = db.prepare("SELECT * FROM settings").all() as { key: string; value: string }[];
    const settings: Record<string, string> = {};
    settingsRows.forEach((row) => (settings[row.key] = row.value));

    const projects = db.prepare("SELECT * FROM projects ORDER BY display_order ASC").all();
    const skills = db.prepare("SELECT * FROM skills").all();
    const growth = db.prepare("SELECT * FROM growth ORDER BY display_order ASC").all();

    res.json({ settings, projects, skills, growth });
  });

  app.post("/api/settings", (req, res) => {
    const { key, value } = req.body;
    const upsert = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    upsert.run(key, value);
    res.json({ success: true });
  });

  app.post("/api/projects", upload.single("thumbnail"), (req, res) => {
    try {
      console.log("Saving project. Body:", req.body);
      const { id, title, video_url, concept, visual_direction, process, learned, feedback, category } = req.body;
      let thumbnail = req.body.thumbnail;
      if (req.file) {
        thumbnail = `/uploads/${req.file.filename}`;
      }

      const projectId = id && id !== "undefined" && id !== "null" && id !== "" ? Number(id) : null;

      if (projectId) {
        const update = db.prepare(`
          UPDATE projects 
          SET title = ?, thumbnail = ?, video_url = ?, concept = ?, visual_direction = ?, process = ?, learned = ?, feedback = ?, category = ?
          WHERE id = ?
        `);
        update.run(title, thumbnail, video_url, concept, visual_direction, process, learned, feedback, category, projectId);
      } else {
        const insert = db.prepare(`
          INSERT INTO projects (title, thumbnail, video_url, concept, visual_direction, process, learned, feedback, category, display_order)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT IFNULL(MAX(display_order), 0) + 1 FROM projects))
        `);
        insert.run(title, thumbnail, video_url, concept, visual_direction, process, learned, feedback, category);
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving project:", error);
      res.status(500).json({ error: "Failed to save project", details: error instanceof Error ? error.message : String(error) });
    }
  });

  app.post("/api/projects/reorder", (req, res) => {
    const { id, direction } = req.body;
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get() as any;
    if (!project) return res.status(404).json({ error: "Project not found" });

    const otherProject = direction === "up"
      ? db.prepare("SELECT * FROM projects WHERE display_order < ? ORDER BY display_order DESC LIMIT 1").get(project.display_order) as any
      : db.prepare("SELECT * FROM projects WHERE display_order > ? ORDER BY display_order ASC LIMIT 1").get(project.display_order) as any;

    if (otherProject) {
      const tempOrder = -1;
      db.prepare("UPDATE projects SET display_order = ? WHERE id = ?").run(tempOrder, project.id);
      db.prepare("UPDATE projects SET display_order = ? WHERE id = ?").run(project.display_order, otherProject.id);
      db.prepare("UPDATE projects SET display_order = ? WHERE id = ?").run(otherProject.display_order, project.id);
    }
    res.json({ success: true });
  });

  app.delete("/api/projects/:id", (req, res) => {
    db.prepare("DELETE FROM projects WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/skills", (req, res) => {
    const { id, category, items } = req.body;
    if (id) {
      db.prepare("UPDATE skills SET category = ?, items = ? WHERE id = ?").run(category, items, id);
    } else {
      db.prepare("INSERT INTO skills (category, items) VALUES (?, ?)").run(category, items);
    }
    res.json({ success: true });
  });

  app.delete("/api/skills/:id", (req, res) => {
    db.prepare("DELETE FROM skills WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/growth", (req, res) => {
    const { id, title, content } = req.body;
    if (id) {
      db.prepare("UPDATE growth SET title = ?, content = ? WHERE id = ?").run(title, content, id);
    } else {
      db.prepare("INSERT INTO growth (title, content) VALUES (?, ?)").run(title, content);
    }
    res.json({ success: true });
  });

  app.delete("/api/growth/:id", (req, res) => {
    db.prepare("DELETE FROM growth WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
