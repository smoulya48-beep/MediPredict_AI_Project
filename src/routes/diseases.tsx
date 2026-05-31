import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DISEASES } from "@/lib/diseases";
import { Search } from "lucide-react";

export const Route = createFileRoute("/diseases")({
  head: () => ({ meta: [{ title: "Disease Library — MediPredict AI" }] }),
  component: DiseasesPage,
});

const severityColor: Record<string, string> = {
  Mild: "bg-emerald-500/20 text-emerald-300",
  Moderate: "bg-yellow-500/20 text-yellow-300",
  High: "bg-orange-500/20 text-orange-300",
  Critical: "bg-red-500/20 text-red-300",
};

function DiseasesPage() {
  const [q, setQ] = useState("");
  const [sev, setSev] = useState<string>("All");
  const filtered = DISEASES.filter((d) =>
    (sev === "All" || d.severity === sev) &&
    (d.name.toLowerCase().includes(q.toLowerCase()) ||
     d.symptoms.some((s) => s.includes(q.toLowerCase())))
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h1 className="font-display text-4xl font-bold">Disease Library</h1>
        <p className="text-muted-foreground mt-2">Browse our database of {DISEASES.length} diseases.</p>

        <div className="mt-6 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or symptom..." className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Mild", "Moderate", "High", "Critical"].map((s) => (
              <Button key={s} size="sm" variant={sev === s ? "default" : "outline"} onClick={() => setSev(s)}>{s}</Button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d) => (
            <div key={d.name} className="glass rounded-2xl p-5 hover:glow-cyan transition-shadow">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-lg">{d.name}</h3>
                <Badge className={severityColor[d.severity]}>{d.severity}</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{d.description}</p>
              <div className="mt-3 text-xs">
                <span className="text-muted-foreground">See: </span>
                <span className="text-primary font-medium">{d.specialist}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {d.symptoms.slice(0, 5).map((s) => (
                  <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white/5 capitalize">{s}</span>
                ))}
                {d.symptoms.length > 5 && <span className="text-xs text-muted-foreground">+{d.symptoms.length - 5}</span>}
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No diseases match your filter.</p>}
      </main>
      <Footer />
    </div>
  );
}
