import { useScrollReveal } from "@/hooks/useScrollReveal";
import Layout from "@/components/Layout";
import { GraduationCap, Award, Terminal, Server } from "lucide-react";

const skills = [
  { name: "Windows Server 2022", level: 90 },
  { name: "Active Directory & GPO", level: 85 },
  { name: "IIS & SSL/TLS", level: 88 },
  { name: "Network Security", level: 82 },
  { name: "PowerShell", level: 78 },
  { name: "Linux Administration", level: 70 },
];

const timeline = [
  {
    icon: GraduationCap,
    year: "2023 — Hozir",
    title: "Cyber Security ta'limi",
    desc: "Server infratuzilmasi va xavfsizlik bo'yicha chuqur bilim olish",
  },
  {
    icon: Award,
    year: "2024",
    title: "Amaliy ish №3 — Certificate Services",
    desc: "AD CS, SSL sertifikat va HTTPS sozlash bo'yicha amaliy loyiha",
  },
  {
    icon: Terminal,
    year: "2024",
    title: "Server Administration",
    desc: "Windows Server 2022 muhitida real loyihalar boshqarish",
  },
  {
    icon: Server,
    year: "2025",
    title: "Infrastructure Architect",
    desc: "To'liq server infratuzilmalarini loyihalash va deploy qilish",
  },
];

export default function About() {
  const heroRef = useScrollReveal();

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div ref={heroRef} className="reveal max-w-2xl">
            <p className="font-mono text-xs text-primary tracking-widest mb-4 uppercase">
              // About Me
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Jasurbek Norpulatov
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Men Cyber Security va Server Administration sohasiga ixtisoslashgan mutaxassisman. 
              Windows Server 2022 muhitida xavfsiz infratuzilma yaratish, SSL sertifikatlarni boshqarish 
              va Active Directory xizmatlarini sozlash bo'yicha amaliy tajribaga egaman.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 border-t border-border/30">
        <div className="container">
          <SectionReveal>
            <h2 className="text-2xl font-bold mb-8">Texnik Ko'nikmalar</h2>
          </SectionReveal>
          <div className="max-w-xl space-y-5">
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 border-t border-border/30">
        <div className="container">
          <SectionReveal>
            <h2 className="text-2xl font-bold mb-10">Tajriba</h2>
          </SectionReveal>
          <div className="max-w-xl space-y-0">
            {timeline.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal stagger-${index + 1}`}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-xs font-mono text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
}

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal stagger-${index + 1} flex gap-4 pb-8 last:pb-0`}>
      <div className="flex flex-col items-center">
        <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <item.icon className="h-5 w-5 text-primary" />
        </div>
        {index < timeline.length - 1 && (
          <div className="w-px flex-1 bg-border/50 mt-2" />
        )}
      </div>
      <div className="pt-1">
        <p className="text-xs font-mono text-primary mb-1">{item.year}</p>
        <h3 className="font-semibold mb-1">{item.title}</h3>
        <p className="text-sm text-muted-foreground">{item.desc}</p>
      </div>
    </div>
  );
}

function SectionReveal({ children }: { children: React.ReactNode }) {
  const ref = useScrollReveal();
  return <div ref={ref} className="reveal">{children}</div>;
}
