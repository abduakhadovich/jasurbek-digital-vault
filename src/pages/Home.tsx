import { Shield, Lock, Server, Network, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Layout from "@/components/Layout";
import { useQuery } from "@tanstack/react-query";
import { DEFAULT_SETTINGS, fetchSiteSettings } from "@/lib/content";

function HeroSection() {
  const ref = useScrollReveal();
  const { data, isError } = useQuery({ queryKey: ["site_settings"], queryFn: fetchSiteSettings });
  const settings = !data || isError ? DEFAULT_SETTINGS : data;
  const [firstWord, ...others] = settings.title.trim().split(/\s+/);
  const rest = others.join(" ");
  return (
    <section className="relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div ref={ref} className="reveal container py-24 md:py-36 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-mono text-primary mb-6">
            <Lock className="h-3 w-3" />
            <span>HTTPS Secured • SSL Certificate Active</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
            {firstWord}
            {rest && (
              <>
                <br />
                <span className="text-primary text-glow">{rest}</span>
              </>
            )}
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            {settings.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive box-glow hover:box-glow-strong transition-shadow"
            >
              Loyihalarni ko'rish
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-secondary cyber-interactive transition-colors"
            >
              Bog'lanish
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Shield,
    title: "Certificate Authority",
    desc: "AD CS orqali sertifikat yaratish va boshqarish",
  },
  {
    icon: Lock,
    title: "SSL/TLS Himoya",
    desc: "HTTPS orqali xavfsiz ulanish ta'minlash",
  },
  {
    icon: Server,
    title: "IIS Web Server",
    desc: "Windows Server 2022 da sayt joylashtirish",
  },
  {
    icon: Network,
    title: "Domain & DNS",
    desc: "Active Directory integratsiyasi",
  },
];

function FeaturesSection() {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container">
        <SectionReveal>
          <h2 className="text-2xl font-bold mb-2">Asosiy Kompetensiyalar</h2>
          <p className="text-muted-foreground mb-12 max-w-md">
            Amaliy ish №3 doirasida qo'llangan texnologiyalar
          </p>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal stagger-${index + 1} group p-6 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 hover:box-glow transition-all cyber-interactive`}
    >
      <feature.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
      <h3 className="font-semibold mb-1">{feature.title}</h3>
      <p className="text-sm text-muted-foreground">{feature.desc}</p>
    </div>
  );
}

function SectionReveal({ children }: { children: React.ReactNode }) {
  const ref = useScrollReveal();
  return <div ref={ref} className="reveal">{children}</div>;
}

function SSLSection() {
  const ref = useScrollReveal();
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl mx-auto">
          <div className="rounded-xl border border-primary/20 bg-card/80 p-8 box-glow">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">SSL Sertifikat Holati</h3>
                <p className="text-xs text-muted-foreground">Active Directory Certificate Services</p>
              </div>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <InfoRow label="Status" value="✓ Valid" valueClass="text-primary" />
              <InfoRow label="Issued To" value="jasurbek.local" />
              <InfoRow label="Issued By" value="SLE-CA (Enterprise CA)" />
              <InfoRow label="Valid From" value="2025-01-15" />
              <InfoRow label="Valid To" value="2026-01-15" />
              <InfoRow label="Key Size" value="RSA 2048-bit" />
              <InfoRow label="Protocol" value="TLS 1.2 / 1.3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value, valueClass = "text-foreground" }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border/30 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <SSLSection />
    </Layout>
  );
}
