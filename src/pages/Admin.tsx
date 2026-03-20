import { useState } from "react";
import Layout from "@/components/Layout";
import { Lock, LogOut, Save, Plus, Trash2, Edit2 } from "lucide-react";
import { toast } from "sonner";

// Demo credentials — in real deployment use hashed passwords and proper auth
const ADMIN_USER = "REDACTED";
const ADMIN_PASS = "REDACTED";

interface Project {
  id: number;
  title: string;
  desc: string;
}

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setLoggedIn(true);
      setError("");
      toast.success("Muvaffaqiyatli kirdingiz!");
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  };

  if (!loggedIn) {
    return (
      <Layout>
        <section className="py-20 md:py-32">
          <div className="container flex justify-center">
            <div className="w-full max-w-sm">
              <div className="text-center mb-8">
                <div className="mx-auto h-14 w-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Lock className="h-7 w-7 text-primary" />
                </div>
                <h1 className="text-2xl font-bold">Admin Panel</h1>
                <p className="text-sm text-muted-foreground mt-1">Tizimga kirish</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Foydalanuvchi</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="admin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Parol</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="••••••••"
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive box-glow hover:box-glow-strong transition-shadow"
                >
                  Kirish
                </button>
              </form>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <AdminDashboard onLogout={() => setLoggedIn(false)} />
    </Layout>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"site" | "projects">("site");
  const [siteTitle, setSiteTitle] = useState("Jasurbek Norpulatov");
  const [siteDesc, setSiteDesc] = useState("Cyber Security & Server Administration mutaxassisi");
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, title: "AD Certificate Services", desc: "Enterprise CA konfiguratsiyasi" },
    { id: 2, title: "SSL/TLS Deploy", desc: "IIS uchun SSL sertifikat" },
    { id: 3, title: "IIS Web Server", desc: "Sayt joylashtirish" },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const addProject = () => {
    if (!newTitle.trim()) return;
    setProjects([...projects, { id: Date.now(), title: newTitle, desc: newDesc }]);
    setNewTitle("");
    setNewDesc("");
    toast.success("Loyiha qo'shildi");
  };

  const removeProject = (id: number) => {
    setProjects(projects.filter((p) => p.id !== id));
    toast.success("Loyiha o'chirildi");
  };

  return (
    <section className="py-20">
      <div className="container max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Saytni boshqarish</p>
          </div>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cyber-interactive"
          >
            <LogOut className="h-4 w-4" />
            Chiqish
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 rounded-lg bg-secondary/50 w-fit">
          {(["site", "projects"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "site" ? "Sayt Ma'lumotlari" : "Loyihalar"}
            </button>
          ))}
        </div>

        {activeTab === "site" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Sayt Sarlavhasi</label>
              <input
                type="text"
                value={siteTitle}
                onChange={(e) => setSiteTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Tavsif</label>
              <textarea
                value={siteDesc}
                onChange={(e) => setSiteDesc(e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
            </div>
            <button
              onClick={() => toast.success("Saqlandi!")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive"
            >
              <Save className="h-4 w-4" />
              Saqlash
            </button>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            {/* Add new */}
            <div className="p-5 rounded-xl border border-border/50 bg-card/50 space-y-3">
              <h3 className="text-sm font-semibold">Yangi loyiha qo'shish</h3>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Loyiha nomi"
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Qisqacha tavsif"
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button
                onClick={addProject}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive"
              >
                <Plus className="h-4 w-4" />
                Qo'shish
              </button>
            </div>

            {/* List */}
            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/50"
                >
                  <div>
                    <p className="text-sm font-medium">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  <button
                    onClick={() => removeProject(p.id)}
                    className="p-2 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cyber-interactive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
