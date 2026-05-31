import { Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-lg text-gradient">MediPredict AI</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            AI-powered disease prediction system using Machine Learning to provide preliminary
            health insights from symptoms. Final year BCA project by Moulya S S.
          </p>
        </div>
        <div>
          <h4 className="font-medium mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/predict">Predict</Link></li>
            <li><Link to="/diseases">Disease Library</Link></li>
            <li><Link to="/tools">Health Tools</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/emergency">Emergency</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MediPredict AI · For educational purposes only · Not a substitute for medical advice
      </div>
    </footer>
  );
}
