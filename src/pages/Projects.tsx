import { useScrollReveal } from "@/hooks/useScrollReveal";
import Layout from "@/components/Layout";
import { Lock, Server, Shield, Network, ExternalLink } from "lucide-react";

const projects = [
  {
    icon: Shield,
    title: "AD Certificate Services",
    category: "PKI / CA",
    desc: "Active Directory Certificate Services o'rnatish va Enterprise CA konfiguratsiyasi. Sertifikat shablonlarini yaratish va boshqarish.",
    tags: ["AD CS", "Enterprise CA", "Certificate Templates"],
    status: "Completed",
  },
  {
    icon: Lock,
    title: "SSL/TLS Sertifikat Deploy",
    category: "Security",
    desc: "IIS web server uchun SSL sertifikat so'rash, tasdiqlash va bog'lash. HTTPS binding sozlash va HTTP → HTTPS redirect.",
    tags: ["SSL", "IIS Binding", "HTTPS", "TLS 1.3"],
    status: "Completed",
  },
  {
    icon: Server,
    title: "IIS Web Server Konfiguratsiya",
    category: "Infrastructure",
    desc: "Windows Server 2022 da IIS web server o'rnatish, sayt yaratish, application pool sozlash va xavfsizlik siyosatlarini qo'llash.",
    tags: ["IIS", "Windows Server", "App Pool"],
    status: "Completed",
  },
  {
    icon: Network,
    title: "Domain va DNS Integratsiya",
    category: "Networking",
    desc: "jasurbek.local domeni uchun DNS zone yaratish, A record qo'shish va Active Directory bilan integratsiya qilish.",
    tags: ["DNS", "Active Directory", "Domain"],
    status: "Active",
  },
];

export default function Projects() {
  const heroRef = useScrollReveal();

  return (
    <Layout>
      <section className="py-20 md:py-28">
        <div className="container">
          <div ref={heroRef} className="reveal max-w-2xl mb-14">
            <p className="font-mono text-xs text-primary tracking-widest mb-4 uppercase">
              // Projects
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Amaliy Loyihalar
            </h1>
            <p className="text-muted-foreground">
              Amaliy ish №3 doirasida bajarilgan loyihalar va server infratuzilmasi ishlari
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal stagger-${index + 1} group rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/30 hover:box-glow transition-all cyber-interactive`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <project.icon className="h-5 w-5 text-primary" />
        </div>
        <span
          className={`text-xs font-mono px-2 py-1 rounded-md ${
            project.status === "Active"
              ? "bg-primary/10 text-primary"
              : "bg-secondary text-muted-foreground"
          }`}
        >
          {project.status}
        </span>
      </div>

      <p className="text-xs font-mono text-muted-foreground mb-1">{project.category}</p>
      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.desc}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2 py-1 rounded-md bg-secondary text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
