import { useState, FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Layout from "@/components/Layout";
import { Send, Mail, MapPin, Server } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const heroRef = useScrollReveal();
  const formRef = useScrollReveal();
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Xabar muvaffaqiyatli yuborildi!");
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <Layout>
      <section className="py-20 md:py-28">
        <div className="container">
          <div ref={heroRef} className="reveal max-w-2xl mb-14">
            <p className="font-mono text-xs text-primary tracking-widest mb-4 uppercase">
              // Contact
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Bog'lanish
            </h1>
            <p className="text-muted-foreground">
              Savollar yoki hamkorlik bo'yicha men bilan bog'laning
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 max-w-4xl">
            {/* Contact info */}
            <div className="md:col-span-2 space-y-6">
              <ContactInfo icon={Mail} label="Email" value="jasurbek@sle.local" />
              <ContactInfo icon={MapPin} label="Joylashuv" value="O'zbekiston" />
              <ContactInfo icon={Server} label="Server" value="web.sle.local" />
            </div>

            {/* Form */}
            <div ref={formRef} className="reveal md:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Ism</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="Ismingiz"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Xabar</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                    placeholder="Xabaringizni yozing..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm cyber-interactive box-glow hover:box-glow-strong transition-shadow disabled:opacity-50 disabled:pointer-events-none"
                >
                  {sending ? "Yuborilmoqda..." : "Yuborish"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ContactInfo({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal flex items-start gap-3">
      <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
