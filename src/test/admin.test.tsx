import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { readFileSync, readdirSync, statSync } from "fs";
import path from "path";
import { parseTags } from "@/lib/content";

// --- Supabase mock ---------------------------------------------------------
const { auth, rpc } = vi.hoisted(() => ({
  auth: {
    getSession: vi.fn(),
    onAuthStateChange: vi.fn(),
    signInWithPassword: vi.fn(),
    signOut: vi.fn(),
  },
  rpc: vi.fn(),
}));

vi.mock("@/lib/supabase", () => ({
  supabase: { auth, rpc, from: vi.fn() },
  isSupabaseConfigured: true,
}));

vi.mock("@/components/Layout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Admin from "@/pages/Admin";

function renderAdmin() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <Admin />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  auth.getSession.mockResolvedValue({ data: { session: null } });
  auth.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } });
});

describe("Admin login", () => {
  it("kirish formasini ko'rsatadi", async () => {
    renderAdmin();
    expect(await screen.findByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Parol")).toBeInTheDocument();
  });

  it("noto'g'ri parolda umumiy xato chiqaradi", async () => {
    auth.signInWithPassword.mockResolvedValue({ error: new Error("Invalid login credentials") });
    renderAdmin();
    fireEvent.change(await screen.findByLabelText("Email"), { target: { value: "a@b.uz" } });
    fireEvent.change(screen.getByLabelText("Parol"), { target: { value: "wrong-pass" } });
    fireEvent.click(screen.getByRole("button", { name: "Kirish" }));
    expect(await screen.findByText("Email yoki parol noto'g'ri")).toBeInTheDocument();
    expect(auth.signInWithPassword).toHaveBeenCalledWith({ email: "a@b.uz", password: "wrong-pass" });
  });

  it("admin bo'lmagan foydalanuvchini panelga kiritmaydi", async () => {
    auth.getSession.mockResolvedValue({
      data: { session: { user: { email: "user@b.uz" } } },
    });
    rpc.mockResolvedValue({ data: false, error: null });
    renderAdmin();
    expect(await screen.findByText(/admin huquqi yo'q/)).toBeInTheDocument();
    expect(screen.queryByText("Sayt Ma'lumotlari")).not.toBeInTheDocument();
  });

  it("admin foydalanuvchiga panelni ochadi", async () => {
    auth.getSession.mockResolvedValue({
      data: { session: { user: { email: "admin@b.uz" } } },
    });
    rpc.mockResolvedValue({ data: true, error: null });
    renderAdmin();
    await waitFor(() => expect(screen.getByText("Sayt Ma'lumotlari")).toBeInTheDocument());
    expect(rpc).toHaveBeenCalledWith("is_admin");
  });
});

describe("parseTags", () => {
  it("vergul bilan ajratilgan teglarni tozalaydi", () => {
    expect(parseTags(" SSL, IIS ,, HTTPS, SSL ")).toEqual(["SSL", "IIS", "HTTPS"]);
  });
});

describe("maxfiy ma'lumot", () => {
  it("src ichida qattiq yozilgan admin login/parol yo'q", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(name) && !full.includes(`${path.sep}test${path.sep}`)) files.push(full);
      }
    };
    walk(path.resolve(__dirname, ".."));
    for (const f of files) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/ADMIN_(PASS|USER)|service_role\s*[:=]/);
    }
  });
});
