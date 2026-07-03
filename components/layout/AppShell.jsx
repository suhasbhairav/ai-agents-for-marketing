import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Activity, BarChart3, Bot, Building2, CheckSquare, Contact, Database, Gauge, Megaphone, PanelLeft, Settings, ShieldCheck, Sparkles, Target, Users } from "lucide-react";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/agent", label: "Agent", icon: Bot },
  { href: "/opportunities", label: "Opportunities", icon: Target },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/audiences", label: "Audiences", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/contacts", label: "Contacts", icon: Contact },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/deals", label: "Deals", icon: Database },
  { href: "/integrations", label: "Integrations", icon: Sparkles },
  { href: "/brand", label: "Brand", icon: ShieldCheck },
  { href: "/knowledge", label: "Knowledge", icon: PanelLeft },
  { href: "/approvals", label: "Approvals", icon: CheckSquare },
  { href: "/activity", label: "Activity", icon: Activity },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-teal-700 text-white">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold text-slate-950">MarketingOS AI</p>
            <p className="text-xs text-slate-500">Demo workspace</p>
          </div>
        </div>
        <nav className="grid gap-1 p-3" aria-label="Primary">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-slate-950 lg:hidden">
            <Sparkles className="h-5 w-5 text-teal-700" />
            MarketingOS AI
          </Link>
          <div className="hidden text-sm text-slate-600 lg:block">Human-approved marketing automation for HubSpot teams</div>
          <UserButton afterSignOutUrl="/" />
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
