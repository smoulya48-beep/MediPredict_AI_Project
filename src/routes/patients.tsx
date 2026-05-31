import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Users, FileText, ChevronRight, Search } from "lucide-react";

export const Route = createFileRoute("/patients")({
  head: () => ({ meta: [{ title: "Patient Reports — MediPredict AI" }] }),
  component: PatientsPage,
});

interface Prediction {
  id: string;
  patient_name: string | null;
  patient_age: number | null;
  patient_gender: string | null;
  top_disease: string;
  confidence: number;
  severity: string | null;
  created_at: string;
  symptoms: string[];
}

function PatientsPage() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<Prediction[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!user) return;
    supabase
      .from("predictions")
      .select("id, patient_name, patient_age, patient_gender, top_disease, confidence, severity, created_at, symptoms")
      .order("created_at", { ascending: false })
      .then(({ data }) => setItems((data as Prediction[]) || []));
  }, [user]);

  const grouped = useMemo(() => {
    const map = new Map<string, Prediction[]>();
    for (const p of items) {
      const key = p.patient_name?.trim() || "Unnamed patient";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    let entries = [...map.entries()];
    if (query.trim()) {
      const q = query.toLowerCase();
      entries = entries.filter(([name]) => name.toLowerCase().includes(q));
    }
    return entries.sort((a, b) => a[0].localeCompare(b[0]));
  }, [items, query]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return (
    <div className="min-h-screen flex flex-col"><Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="glass rounded-2xl p-8 text-center">
          <p>Please sign in to view patient reports.</p>
          <Link to="/auth"><Button className="mt-4">Sign In</Button></Link>
        </div>
      </div><Footer />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl glass flex items-center justify-center glow-cyan">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold">Patient Reports</h1>
            <p className="text-muted-foreground">All predictions grouped by patient.</p>
          </div>
        </div>

        <div className="relative mt-6 mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search patient by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {grouped.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No patient reports yet.</p>
            <Link to="/predict"><Button className="mt-4 glow-cyan">Create first report</Button></Link>
          </div>
        ) : (
          <div className="space-y-6">
            {grouped.map(([name, reports]) => {
              const latest = reports[0];
              return (
                <div key={name} className="glass rounded-2xl p-6">
                  <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-gradient">{name}</h2>
                      <div className="text-xs text-muted-foreground mt-1">
                        {latest.patient_age != null && <>Age {latest.patient_age} · </>}
                        {latest.patient_gender && <>{latest.patient_gender} · </>}
                        {reports.length} report{reports.length === 1 ? "" : "s"}
                      </div>
                    </div>
                    <Badge variant="outline">Last: {new Date(latest.created_at).toLocaleDateString()}</Badge>
                  </div>
                  <div className="space-y-2">
                    {reports.map((r) => (
                      <Link
                        key={r.id}
                        to="/result/$id"
                        params={{ id: r.id }}
                        className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold truncate">{r.top_disease}</span>
                            <Badge variant="outline">{r.confidence}%</Badge>
                            {r.severity && <Badge variant="secondary">{r.severity}</Badge>}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {new Date(r.created_at).toLocaleString()} · {r.symptoms.length} symptoms
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
