import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GraduationCap, Code2, Database, Brain, Sparkles, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — MediPredict AI" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h1 className="font-display text-5xl font-bold text-center">About the Project</h1>
        <p className="text-center text-muted-foreground mt-3">BCA Final Year Project</p>

        <div className="glass rounded-3xl p-8 mt-10 glow-cyan text-center">
          <GraduationCap className="h-12 w-12 mx-auto text-primary mb-4" />
          <h2 className="font-display text-2xl font-bold">Disease Prediction System</h2>
          <p className="text-muted-foreground mt-2">using Artificial Intelligence and Machine Learning</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="glass rounded-xl p-4"><div className="text-muted-foreground">Submitted by</div><div className="font-semibold mt-1">Moulya S S</div></div>
            <div className="glass rounded-xl p-4"><div className="text-muted-foreground">Course</div><div className="font-semibold mt-1">BCA (Final Year)</div></div>
            <div className="glass rounded-xl p-4"><div className="text-muted-foreground">College</div><div className="font-semibold mt-1">Izee Business School</div></div>
            <div className="glass rounded-xl p-4 md:col-span-3"><div className="text-muted-foreground">University</div><div className="font-semibold mt-1">Bangalore University</div></div>
          </div>
        </div>

        <Section icon={Target} title="Problem Statement">
          Many individuals fail to recognize the early symptoms of diseases. Traditional healthcare requires hospital visits and waiting time, which is costly and difficult — especially in rural areas. There is a lack of intelligent systems that can quickly analyze symptoms and provide early predictions.
        </Section>

        <Section icon={Sparkles} title="Proposed System">
          A web-based AI system where users input their symptoms through a simple interface. The system uses Machine Learning classification algorithms to predict the most probable disease, along with severity, recommended specialist, and precautions.
        </Section>

        <Section icon={Brain} title="Methodology">
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            <li><strong>Data Collection:</strong> Symptoms & diseases dataset compiled from medical references and Kaggle.</li>
            <li><strong>Data Preprocessing:</strong> Symptom encoding, normalization, handling missing data.</li>
            <li><strong>Model Development:</strong> Decision Tree, Random Forest, Naïve Bayes classifiers (training phase).</li>
            <li><strong>Model Training & Testing:</strong> 80/20 train-test split, evaluated on a held-out set.</li>
            <li><strong>Evaluation:</strong> Accuracy, precision, recall and confusion matrix metrics.</li>
            <li><strong>System Development:</strong> Web interface for user-friendly symptom entry.</li>
            <li><strong>Testing & Validation:</strong> Real-world symptom inputs verified against expected outputs.</li>
          </ol>
        </Section>

        <Section icon={Code2} title="Technology Stack">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mt-2">
            {[
              { l: "Front-End", v: "React + TypeScript" },
              { l: "Styling", v: "Tailwind CSS v4" },
              { l: "Back-End", v: "Lovable Cloud" },
              { l: "ML Algorithms", v: "Decision Tree · Random Forest · Naïve Bayes" },
              { l: "Database", v: "PostgreSQL" },
              { l: "Auth", v: "Email + Password" },
              { l: "Charts", v: "Recharts" },
              { l: "PDF", v: "jsPDF" },
              { l: "IDE", v: "VS Code · Jupyter" },
            ].map((t) => (
              <div key={t.l} className="glass rounded-xl p-3"><div className="text-xs text-muted-foreground">{t.l}</div><div className="font-medium mt-0.5">{t.v}</div></div>
            ))}
          </div>
        </Section>

        <Section icon={Database} title="Expected Outcome">
          A functional Disease Prediction System that predicts diseases from user-input symptoms with good accuracy, helping users understand possible health conditions early and encouraging timely medical consultation.
        </Section>

        <div className="mt-10 glass rounded-2xl p-6 text-sm text-muted-foreground border border-yellow-500/30">
          <strong className="text-yellow-300">Disclaimer:</strong> This system is for educational and awareness purposes only. It is not a substitute for professional medical diagnosis or treatment. Always consult a qualified healthcare professional for any medical concern.
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Section({ icon: Icon, title, children }: any) {
  return (
    <section className="glass rounded-2xl p-6 mt-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl glass flex items-center justify-center"><Icon className="h-5 w-5 text-primary" /></div>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
      </div>
      <div className="text-muted-foreground">{children}</div>
    </section>
  );
}
