import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[1fr_0.9fr]">
        <section>
          <div className="mb-8 inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
            <Sparkles className="h-4 w-4" />
            MarketingOS AI
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Agentic marketing strategy grounded in your CRM.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Discover revenue opportunities, build governed audiences, draft campaigns, and keep every customer-facing action behind human approval.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard"><Button>Open demo command centre <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link href="/sign-in"><Button variant="secondary">Sign in</Button></Link>
          </div>
        </section>
        <section className="rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm">
          <div className="rounded-lg bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-teal-700" />
              <h2 className="font-semibold text-slate-950">Approval-first workflow</h2>
            </div>
            {["Evidence before recommendation", "Mandatory consent exclusions", "Brand and compliance review", "Clerk authentication, Supabase data storage"].map((item) => (
              <div key={item} className="flex items-center gap-3 border-t border-slate-100 py-3 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-teal-700" />
                {item}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
