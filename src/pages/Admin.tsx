import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Loader2, Lock, LogOut, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  createProject,
  deleteProject,
  fetchProjects,
  fetchSiteSettings,
  parseTags,
  saveSiteSettings,
  type ProjectIcon,
  type ProjectStatus,
} from "@/lib/content";

const inputClass =
  "w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Noma'lum xatolik";
}

export default function Admin() {
  const { session, state, signIn, signOut } = useAdminAuth();

  let content: JSX.Element;
  if (!isSupabaseConfigured) {
    content = <NotConfigured />;
  } else if (state === "loading") {
    content = (
      <div className="flex justify-center py-32" role="status" aria-label="Yuklanmoqda">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  } else if (state === "admin") {
    content = <AdminDashboard email={session?.user.email ?? ""} onLogout={signOut} />;
  } else {
    content = (
      <LoginForm
        onSubmit={signIn}
        notAdmin={state === "not-admin"}
        onSignOut={signOut}
      />
    );
  }

  return <Layout>{content}</Layout>;
}

function NotConfigured() {
  return (
    <section className="py-20 md:py-32">
      <div className="container flex justify-center">
        <div className="w-full max-w-md text-center space-y-3">
          <AlertTriangle className="mx-auto h-8 w-8 text-destructive" />
          <h1 className="text-2xl font-bold">Admin panel sozlanmagan</h1>
          <p className="text-sm text-muted-foreground">
            <code>VITE_SUPABASE_URL</code> va <code>VITE_SUPABASE_ANON_KEY</code> muhit
            o'zgaruvchilari kiritilmagan. README'dagi ko'rsatmaga qarang.
          </p>
        </div>
      </div>
    </section>
  );
}

function LoginForm({
  onSubmit,
  notAdmin,
  onSignOut,
}: {
  onSubmit: (email: string, password: string) => Promise<void>;
  notAdmin: boolean;
  onSignOut: () => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit(email.trim(), password);
      setPassword("");
    } catch {
      // Qaysi maydon xato ekanini oshkor qilmaymiz
      setError("Email yoki parol noto'g'ri");
    } finally {
      setBusy(false);
    }
  };

  return (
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

          {notAdmin && (
            <div className="mb-4 p-3 rounded-lg border border-destructive/40 bg-destructive/10 text-sm">
              Bu hisobda admin huquqi yo'q.{" "}
              <button type="button" onClick={() => void onSignOut()} className="underline">
                Chiqish
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium mb-1.5">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium mb-1.5">
                Parol
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive box-glow hover:box-glow-strong transition-shadow disabled:opacity-60"
            >
              {busy ? "Tekshirilmoqda…" : "Kirish"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function AdminDashboard({ email, onLogout }: { email: string; onLogout: () => Promise<void> }) {
  const [activeTab, setActiveTab] = useState<"site" | "projects">("site");

  return (
    <section className="py-20">
      <div className="container max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
          <button
            onClick={() => void onLogout()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cyber-interactive"
          >
            <LogOut className="h-4 w-4" />
            Chiqish
          </button>
        </div>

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

        {activeTab === "site" ? <SiteSettingsTab /> : <ProjectsTab />}
      </div>
    </section>
  );
}

function SiteSettingsTab() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["site_settings"], queryFn: fetchSiteSettings });
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (data) {
      setTitle(data.title);
      setDescription(data.description);
    }
  }, [data]);

  const save = useMutation({
    mutationFn: () => saveSiteSettings({ title: title.trim(), description: description.trim() }),
    onSuccess: () => {
      toast.success("Saqlandi!");
      void queryClient.invalidateQueries({ queryKey: ["site_settings"] });
    },
    onError: (err) => toast.error(`Saqlanmadi: ${errorMessage(err)}`),
  });

  if (isLoading) return <Loader2 className="h-5 w-5 animate-spin text-primary" />;

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="site-title" className="block text-sm font-medium mb-1.5">
          Sayt Sarlavhasi
        </label>
        <input
          id="site-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="site-desc" className="block text-sm font-medium mb-1.5">
          Tavsif
        </label>
        <textarea
          id="site-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        onClick={() => save.mutate()}
        disabled={save.isPending || !title.trim()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {save.isPending ? "Saqlanmoqda…" : "Saqlash"}
      </button>
    </div>
  );
}

function ProjectsTab() {
  const queryClient = useQueryClient();
  const { data: projects = [], isLoading } = useQuery({ queryKey: ["projects"], queryFn: fetchProjects });
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("Completed");
  const [icon, setIcon] = useState<ProjectIcon>("shield");

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["projects"] });

  const add = useMutation({
    mutationFn: () =>
      createProject({
        title: title.trim(),
        category: category.trim(),
        description: description.trim(),
        tags: parseTags(tags),
        status,
        icon,
        sort_order: projects.reduce((max, p) => Math.max(max, p.sort_order), 0) + 1,
      }),
    onSuccess: () => {
      toast.success("Loyiha qo'shildi");
      setTitle("");
      setCategory("");
      setDescription("");
      setTags("");
      void refresh();
    },
    onError: (err) => toast.error(`Qo'shilmadi: ${errorMessage(err)}`),
  });

  const remove = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      toast.success("Loyiha o'chirildi");
      void refresh();
    },
    onError: (err) => toast.error(`O'chirilmadi: ${errorMessage(err)}`),
  });

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-xl border border-border/50 bg-card/50 space-y-3">
        <h3 className="text-sm font-semibold">Yangi loyiha qo'shish</h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Loyiha nomi"
          maxLength={120}
          className={inputClass}
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Kategoriya (masalan: Security)"
          maxLength={60}
          className={inputClass}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Qisqacha tavsif"
          maxLength={1000}
          rows={2}
          className={`${inputClass} resize-none`}
        />
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Teglar, vergul bilan: SSL, IIS, HTTPS"
          className={inputClass}
        />
        <div className="flex gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            className={inputClass}
            aria-label="Holat"
          >
            <option value="Completed">Completed</option>
            <option value="Active">Active</option>
          </select>
          <select
            value={icon}
            onChange={(e) => setIcon(e.target.value as ProjectIcon)}
            className={inputClass}
            aria-label="Ikonka"
          >
            <option value="shield">Shield</option>
            <option value="lock">Lock</option>
            <option value="server">Server</option>
            <option value="network">Network</option>
          </select>
        </div>
        <button
          onClick={() => add.mutate()}
          disabled={add.isPending || !title.trim()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          Qo'shish
        </button>
      </div>

      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/50"
            >
              <div>
                <p className="text-sm font-medium">{p.title}</p>
                <p className="text-xs text-muted-foreground">
                  {p.category} · {p.status}
                </p>
              </div>
              <button
                onClick={() => {
                  if (window.confirm(`"${p.title}" o'chirilsinmi?`)) remove.mutate(p.id);
                }}
                aria-label={`${p.title} ni o'chirish`}
                className="p-2 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cyber-interactive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
