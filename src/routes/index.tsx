import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Activity, Brain, ShieldCheck, Stethoscope, ArrowRight, Sparkles, HeartPulse, Database } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediPredict AI — Disease Prediction from Symptoms" },
      { name: "description", content: "Get AI-powered preliminary disease predictions from your symptoms in seconds. Free, secure, private." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Brain, title: "ML Powered", desc: "Trained on 27 diseases & 70+ symptoms using weighted classification." },
  { icon: ShieldCheck, title: "Private & Secure", desc: "Row-level security ensures only you can see your predictions." },
  { icon: Stethoscope, title: "Specialist Match", desc: "Each prediction recommends the right medical specialist." },
  { icon: Sparkles, title: "Instant Results", desc: "Get top 5 most likely diseases ranked by confidence score." },
];

const stats = [
  { value: "27+", label: "Diseases" },
  { value: "70+", label: "Symptoms" },
  { value: "10", label: "Categories" },
  { value: "<2s", label: "Prediction" },
];

const tips = [
  { title: "Stay Hydrated", desc: "Drink at least 8 glasses of water daily to support metabolism." },
  { title: "Sleep 7-8 Hours", desc: "Quality sleep boosts immunity and mental clarity." },
  { title: "Exercise Daily", desc: "30 minutes of moderate activity reduces disease risk significantly." },
];

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm mb-6">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Powered by Machine Learning</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight">
            Predict diseases <br />
            from your <span className="text-gradient">symptoms</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            An intelligent disease prediction system built with machine learning.
            Enter your symptoms and get preliminary insights in seconds.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/predict">
              <Button size="lg" className="glow-cyan animate-pulse-glow">
                Start Prediction <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/diseases">
              <Button size="lg" variant="outline">Browse Diseases</Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-center font-display text-4xl font-bold">Why MediPredict AI?</h2>
        <p className="text-center text-muted-foreground mt-3 max-w-2xl mx-auto">
          Built using classification algorithms inspired by Decision Tree, Random Forest and Naïve Bayes.
        </p>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:glow-cyan transition-shadow">
              <div className="h-12 w-12 rounded-xl glass flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-center font-display text-4xl font-bold">How It Works</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { n: "01", icon: Activity, title: "Enter Symptoms", desc: "Select from 70+ symptoms organized in clear categories." },
            { n: "02", icon: Brain, title: "AI Analyzes", desc: "Our weighted matching algorithm scores each disease against your input." },
            { n: "03", icon: HeartPulse, title: "Get Insights", desc: "Receive top predictions with confidence, severity & specialist guidance." },
          ].map((s) => (
            <div key={s.n} className="glass rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-6xl font-display font-bold text-primary/10">{s.n}</div>
              <s.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-xl">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Wellness tips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-center font-display text-4xl font-bold">Daily Wellness Tips</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {tips.map((t) => (
            <div key={t.title} className="glass rounded-2xl p-6">
              <Database className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="glass rounded-3xl p-12 text-center glow-cyan">
          <h2 className="font-display text-4xl font-bold">Ready to check your symptoms?</h2>
          <p className="text-muted-foreground mt-4">Get free, instant, AI-powered insights.</p>
          <Link to="/predict">
            <Button size="lg" className="mt-8 glow-cyan">Start Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
