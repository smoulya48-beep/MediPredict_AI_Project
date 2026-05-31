import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Shield, Users, Activity, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — MediPredict AI" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [adminExists, setAdminExists] = useState<boolean | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate({ to: "/admin-login" });
  }, [user, authLoading, navigate]);

  const loadAll = async () => {
    if (!user) return;
    // Check role
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id);
    const admin = !!roles?.some((r: any) => r.role === "admin");
    setIsAdmin(admin);

    // Check if any admin exists (RLS lets users see own roles only; use count via RPC-style)
    const { count } = await supabase
      .from("user_roles")
      .select("*", { count: "exact", head: true })
      .eq("role", "admin");
    setAdminExists((count ?? 0) > 0);

    if (admin) {
      const [{ data: profiles }, { data: preds }] = await Promise.all([
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("predictions").select("*").order("created_at", { ascending: false }),
      ]);
      setUsers(profiles || []);
      setPredictions(preds || []);
    }
  };

  useEffect(() => { loadAll(); }, [user]);

  const claimAdmin = async () => {
    setClaiming(true);
    const { error } = await supabase.rpc("claim_admin");
    setClaiming(false);
    if (error) toast.error(error.message);
    else {
      toast.success("You are now the admin!");
      loadAll();
    }
  };

  if (authLoading || isAdmin === null) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="glass rounded-2xl p-8 max-w-md text-center">
            <Shield className="h-12 w-12 mx-auto text-primary mb-4" />
            <h1 className="font-display text-2xl font-bold mb-2">Admin Panel</h1>
            {adminExists ? (
              <>
                <AlertTriangle className="h-8 w-8 mx-auto text-destructive mt-4 mb-2" />
                <p className="text-muted-foreground">Access denied. Admin is already claimed and locked to the owner account.</p>
                <Link to="/dashboard"><Button variant="outline" className="mt-4">Back to Dashboard</Button></Link>
              </>
            ) : (
              <>
                <p className="text-muted-foreground mb-4">No admin exists yet. Claim admin access for your account ({user?.email}). This is one-time and permanent.</p>
                <Button onClick={claimAdmin} disabled={claiming} className="glow-cyan">
                  {claiming ? "Claiming..." : "Claim Admin Access"}
                </Button>
              </>
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const totalUsers = users.length;
  const totalPredictions = predictions.length;
  const userPredCount: Record<string, number> = {};
  predictions.forEach((p) => { userPredCount[p.user_id] = (userPredCount[p.user_id] || 0) + 1; });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="font-display text-3xl font-bold text-gradient">Admin Panel</h1>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <div className="glass rounded-2xl p-6">
            <Users className="h-6 w-6 text-primary mb-2" />
            <div className="text-3xl font-bold">{totalUsers}</div>
            <div className="text-sm text-muted-foreground">Total Users</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <Activity className="h-6 w-6 text-primary mb-2" />
            <div className="text-3xl font-bold">{totalPredictions}</div>
            <div className="text-sm text-muted-foreground">Total Predictions</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <Activity className="h-6 w-6 text-primary mb-2" />
            <div className="text-3xl font-bold">{totalUsers > 0 ? (totalPredictions / totalUsers).toFixed(1) : "0"}</div>
            <div className="text-sm text-muted-foreground">Avg per User</div>
          </div>
        </div>

        <section className="glass rounded-2xl p-6 mb-8">
          <h2 className="font-display text-xl font-bold mb-4">Users ({totalUsers})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground border-b">
                <tr><th className="py-2">Name</th><th>Email</th><th>Joined</th><th className="text-right">Predictions</th></tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-border/50">
                    <td className="py-2">{u.full_name || "—"}</td>
                    <td>{u.email || "—"}</td>
                    <td>{new Date(u.created_at).toLocaleDateString()}</td>
                    <td className="text-right">{userPredCount[u.id] || 0}</td>
                  </tr>
                ))}
                {users.length === 0 && <tr><td colSpan={4} className="py-4 text-center text-muted-foreground">No users yet</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold mb-4">All Prediction History ({totalPredictions})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground border-b">
                <tr>
                  <th className="py-2">Date</th><th>Patient</th><th>User</th><th>Top Disease</th><th>Severity</th><th className="text-right">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {predictions.slice(0, 100).map((p) => {
                  const u = users.find((x) => x.id === p.user_id);
                  return (
                    <tr key={p.id} className="border-b border-border/50">
                      <td className="py-2">{new Date(p.created_at).toLocaleDateString()}</td>
                      <td>{p.patient_name || "—"}</td>
                      <td>{u?.email || p.user_id.slice(0, 8)}</td>
                      <td>{p.top_disease}</td>
                      <td>{p.severity || "—"}</td>
                      <td className="text-right">{Math.round(Number(p.confidence) * 100)}%</td>
                    </tr>
                  );
                })}
                {predictions.length === 0 && <tr><td colSpan={6} className="py-4 text-center text-muted-foreground">No predictions yet</td></tr>}
              </tbody>
            </table>
            {predictions.length > 100 && <p className="text-xs text-muted-foreground mt-2">Showing latest 100 of {predictions.length}</p>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
