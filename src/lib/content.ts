import { Lock, Network, Server, Shield, type LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

export type ProjectStatus = "Completed" | "Active";
export type ProjectIcon = "shield" | "lock" | "server" | "network";

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  icon: ProjectIcon;
  sort_order: number;
}

export interface SiteSettings {
  title: string;
  description: string;
}

export type NewProject = Omit<Project, "id">;

export const PROJECT_ICONS: Record<ProjectIcon, LucideIcon> = {
  shield: Shield,
  lock: Lock,
  server: Server,
  network: Network,
};

/** Supabase sozlanmagan yoki ishlamay qolsa ko'rsatiladigan ma'lumotlar */
export const DEFAULT_SETTINGS: SiteSettings = {
  title: "Jasurbek Norpulatov",
  description:
    "Cyber Security & Server Administration mutaxassisi. Windows Server 2022 muhitida xavfsiz infratuzilma loyihalash va boshqarish.",
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 1,
    icon: "shield",
    title: "AD Certificate Services",
    category: "PKI / CA",
    description:
      "Active Directory Certificate Services o'rnatish va Enterprise CA konfiguratsiyasi. Sertifikat shablonlarini yaratish va boshqarish.",
    tags: ["AD CS", "Enterprise CA", "Certificate Templates"],
    status: "Completed",
    sort_order: 1,
  },
  {
    id: 2,
    icon: "lock",
    title: "SSL/TLS Sertifikat Deploy",
    category: "Security",
    description:
      "IIS web server uchun SSL sertifikat so'rash, tasdiqlash va bog'lash. HTTPS binding sozlash va HTTP → HTTPS redirect.",
    tags: ["SSL", "IIS Binding", "HTTPS", "TLS 1.3"],
    status: "Completed",
    sort_order: 2,
  },
  {
    id: 3,
    icon: "server",
    title: "IIS Web Server Konfiguratsiya",
    category: "Infrastructure",
    description:
      "Windows Server 2022 da IIS web server o'rnatish, sayt yaratish, application pool sozlash va xavfsizlik siyosatlarini qo'llash.",
    tags: ["IIS", "Windows Server", "App Pool"],
    status: "Completed",
    sort_order: 3,
  },
  {
    id: 4,
    icon: "network",
    title: "Domain va DNS Integratsiya",
    category: "Networking",
    description:
      "jasurbek.local domeni uchun DNS zone yaratish, A record qo'shish va Active Directory bilan integratsiya qilish.",
    tags: ["DNS", "Active Directory", "Domain"],
    status: "Active",
    sort_order: 4,
  },
];

const PROJECT_COLUMNS = "id,title,category,description,tags,status,icon,sort_order";

export async function fetchProjects(): Promise<Project[]> {
  if (!supabase) return DEFAULT_PROJECTS;
  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Project[];
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (!supabase) return DEFAULT_SETTINGS;
  const { data, error } = await supabase
    .from("site_settings")
    .select("title,description")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  return data ?? DEFAULT_SETTINGS;
}

function requireClient() {
  if (!supabase) throw new Error("Supabase sozlanmagan");
  return supabase;
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const { error } = await requireClient()
    .from("site_settings")
    .update({ ...settings, updated_at: new Date().toISOString() })
    .eq("id", 1);
  if (error) throw error;
}

export async function createProject(project: NewProject): Promise<void> {
  const { error } = await requireClient().from("projects").insert(project);
  if (error) throw error;
}

export async function deleteProject(id: number): Promise<void> {
  const { error } = await requireClient().from("projects").delete().eq("id", id);
  if (error) throw error;
}

/** "SSL, IIS ,  HTTPS" -> ["SSL", "IIS", "HTTPS"] */
export function parseTags(input: string): string[] {
  return [...new Set(input.split(",").map((t) => t.trim()).filter(Boolean))].slice(0, 10);
}
