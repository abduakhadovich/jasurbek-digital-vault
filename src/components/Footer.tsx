import { Shield, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-mono text-sm font-bold text-primary">JN::SEC</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Cyber Security & Server Administration. Windows Server 2022 muhitida xavfsiz infratuzilma yaratish.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold tracking-widest text-muted-foreground mb-3 uppercase">
              Texnologiyalar
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Windows Server 2022</li>
              <li>Active Directory & CA</li>
              <li>IIS + SSL/TLS</li>
              <li>ASP.NET Core</li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold tracking-widest text-muted-foreground mb-3 uppercase">
              Server Info
            </h4>
            <div className="space-y-2 text-sm font-mono">
              <div className="flex items-center gap-2 text-primary/80">
                <Lock className="h-3 w-3" />
                <span>https://jasurbek.local</span>
              </div>
              <p className="text-muted-foreground">Domain: web.sle.local</p>
              <p className="text-muted-foreground">SSL: AD CS Certificate</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2025 Jasurbek Norpulatov — Amaliy ish №3: Certificate Services
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-primary/60">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            Server Status: Online
          </div>
        </div>
      </div>
    </footer>
  );
}
