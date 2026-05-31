import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, FileSearch } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History — MediPredict AI" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<any[]>([]);

  const load = () => {
    if (!user) return;
    supabase.from("predictions").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setItems(data || []));
  };

  useEffect(() => { load(); }, [user]);

  const remove = async (id: string) => {
    const { error } = await supabase.from("predictions").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); load(); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return (
    <div className="min-h-screen flex flex-col"><Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="glass rounded-2xl p-8 text-center">
          <p>Please sign in.</p>
          <Link to="/auth"><Button className="mt-4">Sign In</Button></Link>
        </div>
      </div><Footer />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h1 className="font-display text-4xl font-bold">My History</h1>
        <p className="text-muted-foreground mt-2">All your past predictions, private to you.</p>

        {items.length === 0 ? (
          <div className="glass rounded-2xl p-12 mt-8 text-center">
            <FileSearch className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No predictions yet.</p>
            <Link to="/predict"><Button className="mt-4 glow-cyan">Make first prediction</Button></Link>
          </div>
        ) : (
          <div className="mt-8 space-y-3">
            {items.map((p) => (
              <div key={p.id} className="glass rounded-xl p-4 flex items-center justify-between">
                <Link to="/result/$id" params={{ id: p.id }} className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {p.patient_name && <span className="text-sm font-medium text-primary">{p.patient_name}</span>}
                    <span className="font-semibold">{p.top_disease}</span>
                    <Badge variant="outline">{p.confidence}%</Badge>
                    {p.severity && <Badge variant="secondary">{p.severity}</Badge>}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {new Date(p.created_at).toLocaleString()} · {p.symptoms.length} symptoms
                  </div>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => remove(p.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
