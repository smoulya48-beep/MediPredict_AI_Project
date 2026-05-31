import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Activity, ListChecks, TrendingUp, User as UserIcon } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — MediPredict AI" }] }),
  component: DashboardPage,
});

const COLORS = ["#22d3ee", "#34d399", "#a78bfa", "#fbbf24", "#fb7185"];

function DashboardPage() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    supabase.from("predictions").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setItems(data || []));
  }, [user]);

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

  // aggregate
  const diseaseCounts: Record<string, number> = {};
  const severityCounts: Record<string, number> = {};
  items.forEach((p) => {
    diseaseCounts[p.top_disease] = (diseaseCounts[p.top_disease] || 0) + 1;
    if (p.severity) severityCounts[p.severity] = (severityCounts[p.severity] || 0) + 1;
  });
  const barData = Object.entries(diseaseCounts).map(([name, count]) => ({ name, count })).slice(0, 6);
  const pieData = Object.entries(severityCounts).map(([name, value]) => ({ name, value }));
  const avgConf = items.length ? Math.round(items.reduce((a, p) => a + Number(p.confidence), 0) / items.length) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {user.email}</p>
          </div>
          <div className="flex gap-2">
            <Link to="/profile"><Button variant="outline"><UserIcon className="mr-2 h-4 w-4" />Profile</Button></Link>
            <Link to="/predict"><Button className="glow-cyan">New Prediction</Button></Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: ListChecks, label: "Total Predictions", value: items.length },
            { icon: Activity, label: "Unique Diseases", value: Object.keys(diseaseCounts).length },
            { icon: TrendingUp, label: "Avg Confidence", value: `${avgConf}%` },
            { icon: UserIcon, label: "Account", value: "Active" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <s.icon className="h-5 w-5 text-primary mb-2" />
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <p className="text-muted-foreground">No data yet. Make your first prediction!</p>
            <Link to="/predict"><Button className="mt-4 glow-cyan">Get Started</Button></Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Top Predicted Diseases</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8 }} />
                  <Bar dataKey="count" fill="#22d3ee" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Severity Distribution</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <Link to="/history"><Button variant="outline">View Full History</Button></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
