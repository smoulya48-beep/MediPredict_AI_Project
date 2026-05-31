import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Activity, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/predict", label: "Predict" },
  { to: "/patients", label: "Patients" },
  { to: "/diseases", label: "Diseases" },
  { to: "/tools", label: "Tools" },
  { to: "/emergency", label: "Emergency" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <div className="h-9 w-9 rounded-xl glass flex items-center justify-center glow-cyan">
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <span className="text-gradient">MediPredict AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              activeProps={{ className: "px-3 py-2 text-sm text-primary font-medium" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Link to="/admin-login">
            <Button variant="ghost" size="sm">Admin</Button>
          </Link>
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button variant="default" size="sm" className="glow-cyan">Sign In</Button>
            </Link>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t px-4 py-3 flex flex-col gap-2">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="py-2 text-sm" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/admin-login" onClick={() => setOpen(false)}><Button variant="ghost" size="sm" className="w-full">Admin</Button></Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)}><Button variant="ghost" size="sm" className="w-full">Dashboard</Button></Link>
              <Button variant="outline" size="sm" onClick={handleSignOut}>Sign Out</Button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setOpen(false)}><Button size="sm" className="w-full">Sign In</Button></Link>
          )}
        </div>
      )}
    </nav>
  );
}
