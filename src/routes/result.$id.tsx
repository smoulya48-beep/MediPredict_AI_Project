import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { PredictionResult } from "@/lib/prediction";
import { AlertTriangle, Stethoscope, Download, Share2, ArrowLeft, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/result/$id")({
  head: () => ({ meta: [{ title: "Result — MediPredict AI" }] }),
  component: ResultPage,
});

const severityColor = {
  Mild: "bg-emerald-500/20 text-emerald-300",
  Moderate: "bg-yellow-500/20 text-yellow-300",
  High: "bg-orange-500/20 text-orange-300",
  Critical: "bg-red-500/20 text-red-300",
};

function ResultPage() {
  const { id } = useParams({ from: "/result/$id" });
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); return; }
    supabase.from("predictions").select("*").eq("id", id).single().then(({ data, error }) => {
      if (error) toast.error(error.message);
      else setData(data);
      setLoading(false);
    });
  }, [id, user, authLoading]);

  const handleDownload = async () => {
    if (!data) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text("MediPredict AI — Patient Report", 20, 20);
    doc.setFontSize(11);
    let y = 32;
    if (data.patient_name) { doc.text(`Patient: ${data.patient_name}`, 20, y); y += 7; }
    if (data.patient_age || data.patient_gender) {
      doc.text(`Age/Gender: ${data.patient_age ?? "—"} / ${data.patient_gender ?? "—"}`, 20, y); y += 7;
    }
    doc.text(`Date: ${new Date(data.created_at).toLocaleString()}`, 20, y); y += 7;
    doc.text(`Symptoms: ${data.symptoms.join(", ")}`, 20, y, { maxWidth: 170 }); y += 12;
    doc.text(`Top Prediction: ${data.top_disease} (${data.confidence}%)`, 20, y); y += 7;
    doc.text(`Severity: ${data.severity}`, 20, y); y += 7;
    if (data.patient_notes) { doc.text(`Notes: ${data.patient_notes}`, 20, y, { maxWidth: 170 }); y += 12; } else { y += 5; }
    doc.setFontSize(13); doc.text("Top Predictions:", 20, y); y += 8;
    doc.setFontSize(10);
    (data.results as PredictionResult[]).forEach((r) => {
      doc.text(`${r.disease} — ${r.confidence}% (${r.severity}, see ${r.specialist})`, 20, y, { maxWidth: 170 });
      y += 7;
    });
    doc.save(`report-${data.patient_name || "patient"}-${id.slice(0, 8)}.pdf`);
  };

  const handleShare = async () => {
    if (!data) return;
    const text = `My MediPredict AI result: ${data.top_disease} (${data.confidence}% confidence)`;
    if (navigator.share) await navigator.share({ title: "MediPredict AI", text });
    else { await navigator.clipboard.writeText(text); toast.success("Copied to clipboard"); }
  };

  if (loading || authLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return (
    <div className="min-h-screen flex flex-col"><Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="glass rounded-2xl p-8 text-center">
          <p>Please sign in to view results.</p>
          <Link to="/auth"><Button className="mt-4">Sign In</Button></Link>
        </div>
      </div><Footer />
    </div>
  );
  if (!data) return <div className="min-h-screen flex items-center justify-center">Result not found.</div>;

  const results = data.results as PredictionResult[];
  const top = results[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full">
        <Link to="/predict" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> New prediction
        </Link>

        {/* Patient info */}
        {data.patient_name && (
          <div className="glass rounded-2xl p-5 mb-6 flex flex-wrap gap-6 items-center">
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Patient</div>
              <div className="font-display text-xl font-bold">{data.patient_name}</div>
            </div>
            {data.patient_age != null && (
              <div><div className="text-xs text-muted-foreground uppercase tracking-wide">Age</div><div className="font-semibold">{data.patient_age}</div></div>
            )}
            {data.patient_gender && (
              <div><div className="text-xs text-muted-foreground uppercase tracking-wide">Gender</div><div className="font-semibold">{data.patient_gender}</div></div>
            )}
            <div className="ml-auto text-xs text-muted-foreground">{new Date(data.created_at).toLocaleString()}</div>
            {data.patient_notes && (
              <div className="w-full pt-3 border-t border-white/10 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Notes: </span>{data.patient_notes}
              </div>
            )}
          </div>
        )}

        {/* Top result */}
        <div className="glass rounded-3xl p-8 glow-cyan mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge className={severityColor[top.severity]}>{top.severity}</Badge>
              <h1 className="font-display text-4xl font-bold mt-3">{top.disease}</h1>
              <p className="text-muted-foreground mt-2 max-w-2xl">{top.description}</p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-display font-bold text-gradient">{top.confidence}%</div>
              <div className="text-xs text-muted-foreground">confidence</div>
            </div>
          </div>
          <Progress value={top.confidence} className="mt-6" />
          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={handleDownload} variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />PDF</Button>
            <Button onClick={handleShare} variant="outline" size="sm"><Share2 className="mr-2 h-4 w-4" />Share</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="glass rounded-2xl p-6">
            <Stethoscope className="h-6 w-6 text-primary mb-2" />
            <h3 className="font-semibold">Recommended Specialist</h3>
            <p className="text-2xl font-display font-bold mt-2 text-gradient">{top.specialist}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <ShieldCheck className="h-6 w-6 text-accent mb-2" />
            <h3 className="font-semibold">Precautions</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {top.precautions.map((p) => <li key={p}>• {p}</li>)}
            </ul>
          </div>
        </div>

        {/* Alternatives */}
        <h2 className="font-display text-2xl font-bold mb-4">Other possibilities</h2>
        <div className="space-y-3">
          {results.slice(1).map((r) => (
            <div key={r.disease} className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{r.disease}</span>
                  <Badge className={severityColor[r.severity]}>{r.severity}</Badge>
                </div>
                <div className="text-xs text-muted-foreground mt-1">See {r.specialist}</div>
              </div>
              <div className="text-2xl font-display font-bold text-gradient">{r.confidence}%</div>
            </div>
          ))}
        </div>

        <div className="mt-8 glass rounded-xl p-4 flex items-start gap-3 text-sm">
          <AlertTriangle className="h-5 w-5 text-yellow-400 flex-shrink-0" />
          <p className="text-muted-foreground">
            This is an AI-based preliminary prediction and not a medical diagnosis.
            Please consult a qualified doctor for proper evaluation.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
