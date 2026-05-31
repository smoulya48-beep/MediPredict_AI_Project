import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { User, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — MediPredict AI" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [stats, setStats] = useState({ count: 0 });

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("full_name").eq("id", user.id).single().then(({ data }) => setName(data?.full_name || ""));
    supabase.from("predictions").select("*", { count: "exact", head: true }).then(({ count }) => setStats({ count: count || 0 }));
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("profiles").update({ full_name: name }).eq("id", user!.id);
    if (error) toast.error(error.message); else toast.success("Profile updated");
  };

  const deleteAll = async () => {
    if (!confirm("Delete all your predictions? This cannot be undone.")) return;
    const { error } = await supabase.from("predictions").delete().eq("user_id", user!.id);
    if (error) toast.error(error.message); else { toast.success("All predictions deleted"); setStats({ count: 0 }); }
  };

  const signOutNow = async () => { await signOut(); navigate({ to: "/" }); };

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
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-16 w-16 rounded-2xl glass flex items-center justify-center glow-cyan">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold">My Profile</h1>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="glass rounded-2xl p-5"><div className="text-2xl font-display font-bold">{stats.count}</div><div className="text-xs text-muted-foreground">Predictions made</div></div>
          <div className="glass rounded-2xl p-5"><div className="text-2xl font-display font-bold">Active</div><div className="text-xs text-muted-foreground">Account status</div></div>
          <div className="glass rounded-2xl p-5"><div className="text-2xl font-display font-bold">Free</div><div className="text-xs text-muted-foreground">Plan</div></div>
        </div>

        <form onSubmit={save} className="glass rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold">Account Details</h3>
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label>Email</Label>
            <Input value={user.email || ""} disabled />
          </div>
          <Button type="submit" className="glow-cyan">Save Changes</Button>
        </form>

        <div className="mt-6 glass rounded-2xl p-6 border border-destructive/30">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="font-semibold text-destructive">Danger Zone</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">These actions are permanent.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="destructive" onClick={deleteAll}>Delete All Predictions</Button>
            <Button variant="outline" onClick={signOutNow}>Sign Out</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
