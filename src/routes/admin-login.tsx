import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Shield, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/admin-login")({
  head: () => ({ meta: [{ title: "Admin Login — MediPredict AI" }] }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) verifyAndRoute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const verifyAndRoute = async () => {
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("role", "admin");
    if (roles && roles.length > 0) {
      navigate({ to: "/admin" });
    } else {
      // Signed in but not admin — sign out and warn
      await supabase.auth.signOut();
      toast.error("This account does not have admin access.");
    }
  };

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) toast.error(error.message);
    else toast.success("Verifying admin access...");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <header className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to site
        </Link>
      </header>
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md glass rounded-2xl p-8 border border-primary/30">
          <div className="flex justify-center mb-6">
            <div className="h-14 w-14 rounded-2xl glass flex items-center justify-center">
              <Shield className="h-7 w-7 text-primary" />
            </div>
          </div>
          <h1 className="text-center font-display text-2xl font-bold">Admin Portal</h1>
          <p className="text-center text-sm text-muted-foreground mt-2">
            Restricted access. Authorized personnel only.
          </p>

          <form onSubmit={signIn} className="space-y-4 mt-6">
            <div>
              <Label htmlFor="admin-email">Admin Email</Label>
              <Input id="admin-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="admin-password">Password</Label>
              <Input id="admin-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full glow-cyan" disabled={loading}>
              {loading ? "Verifying..." : "Sign In as Admin"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            Not an admin? <Link to="/auth" className="text-primary hover:underline">User sign in</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
