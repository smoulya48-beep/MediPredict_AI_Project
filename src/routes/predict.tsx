import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SYMPTOM_CATEGORIES } from "@/lib/diseases";
import { predictDiseases } from "@/lib/prediction";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Brain, Loader2 } from "lucide-react";

export const Route = createFileRoute("/predict")({
  head: () => ({ meta: [{ title: "Predict — MediPredict AI" }] }),
  component: PredictPage,
});

function PredictPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [patientNotes, setPatientNotes] = useState("");

  const toggle = (s: string) => {
    const next = new Set(selected);
    if (next.has(s)) next.delete(s); else next.add(s);
    setSelected(next);
  };

  const handlePredict = async () => {
    if (!patientName.trim()) { toast.error("Enter a patient name"); return; }
    if (selected.size === 0) { toast.error("Select at least one symptom"); return; }
    if (!user) { navigate({ to: "/auth" }); return; }
    setLoading(true);
    const symptoms = [...selected];
    const results = predictDiseases(symptoms);
    if (results.length === 0) { toast.error("No matches. Try different symptoms."); setLoading(false); return; }

    const top = results[0];
    const { data, error } = await supabase.from("predictions").insert({
      user_id: user.id,
      symptoms,
      top_disease: top.disease,
      confidence: top.confidence,
      severity: top.severity,
      results: results as any,
      patient_name: patientName.trim(),
      patient_age: patientAge ? parseInt(patientAge, 10) : null,
      patient_gender: patientGender || null,
      patient_notes: patientNotes.trim() || null,
    }).select().single();

    setLoading(false);
    if (error) { toast.error(error.message); return; }
    navigate({ to: "/result/$id", params: { id: data.id } });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs mb-4">
            <Brain className="h-3.5 w-3.5 text-primary" /> AI Symptom Checker
          </div>
          <h1 className="font-display text-4xl font-bold">What symptoms are you experiencing?</h1>
          <p className="text-muted-foreground mt-3">Select all that apply. {selected.size} selected.</p>
        </div>

        <div className="glass rounded-2xl p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4 text-gradient">Patient details</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="pname">Full name *</Label>
              <Input id="pname" value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="e.g. John Doe" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="page">Age</Label>
              <Input id="page" type="number" min="0" max="120" value={patientAge} onChange={(e) => setPatientAge(e.target.value)} placeholder="e.g. 32" className="mt-1" />
            </div>
            <div>
              <Label>Gender</Label>
              <Select value={patientGender} onValueChange={setPatientGender}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="pnotes">Notes (optional)</Label>
            <Textarea id="pnotes" value={patientNotes} onChange={(e) => setPatientNotes(e.target.value)} placeholder="Medical history, allergies, current medications..." className="mt-1" rows={2} />
          </div>
        </div>

        <div className="space-y-6">
          {Object.entries(SYMPTOM_CATEGORIES).map(([cat, syms]) => (
            <div key={cat} className="glass rounded-2xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-gradient">{cat}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {syms.map((s) => (
                  <label key={s} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <Checkbox checked={selected.has(s)} onCheckedChange={() => toggle(s)} />
                    <span className="text-sm capitalize">{s}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sticky bottom-4 mt-8 flex justify-center">
          <Button size="lg" onClick={handlePredict} disabled={loading} className="glow-cyan min-w-[240px]">
            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : `Predict (${selected.size} symptoms)`}
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
