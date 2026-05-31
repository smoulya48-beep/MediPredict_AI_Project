import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Phone, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/emergency")({
  head: () => ({ meta: [{ title: "Emergency — MediPredict AI" }] }),
  component: EmergencyPage,
});

const helplines = [
  { name: "National Emergency", number: "112", desc: "All-in-one emergency response" },
  { name: "Ambulance", number: "102", desc: "Free ambulance service across India" },
  { name: "Emergency Medical Service", number: "108", desc: "Medical, fire, police emergency" },
  { name: "Women Helpline", number: "1091", desc: "24/7 women in distress" },
  { name: "Child Helpline", number: "1098", desc: "Children in need of care" },
  { name: "Mental Health (iCALL)", number: "9152987821", desc: "Free counselling support" },
  { name: "Disaster Management", number: "1078", desc: "Natural disaster response" },
  { name: "Blood Bank", number: "104", desc: "Health information helpline" },
];

function EmergencyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-destructive/20 mb-4">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="font-display text-4xl font-bold">Emergency Helplines</h1>
          <p className="text-muted-foreground mt-2">Save these numbers. They could save a life.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {helplines.map((h) => (
            <a key={h.number} href={`tel:${h.number}`} className="glass rounded-2xl p-5 flex items-center justify-between hover:glow-cyan transition-shadow">
              <div>
                <div className="font-semibold">{h.name}</div>
                <div className="text-xs text-muted-foreground">{h.desc}</div>
              </div>
              <div className="flex items-center gap-2 text-2xl font-display font-bold text-gradient">
                <Phone className="h-5 w-5" />{h.number}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 glass rounded-2xl p-6 border border-destructive/30">
          <h3 className="font-semibold text-destructive mb-2">When to call emergency services</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Chest pain or difficulty breathing</li>
            <li>• Severe bleeding or head injury</li>
            <li>• Loss of consciousness or seizures</li>
            <li>• Suspected stroke (face drooping, arm weakness, speech difficulty)</li>
            <li>• Severe allergic reactions</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
