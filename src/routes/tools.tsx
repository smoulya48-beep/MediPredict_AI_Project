import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Heart, Flame } from "lucide-react";

export const Route = createFileRoute("/tools")({
  head: () => ({ meta: [{ title: "Health Tools — MediPredict AI" }] }),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h1 className="font-display text-4xl font-bold">Health Calculators</h1>
        <p className="text-muted-foreground mt-2">Quick tools for monitoring your wellness.</p>

        <Tabs defaultValue="bmi" className="mt-8">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="bmi"><Activity className="h-4 w-4 mr-1" />BMI</TabsTrigger>
            <TabsTrigger value="bmr"><Flame className="h-4 w-4 mr-1" />BMR</TabsTrigger>
            <TabsTrigger value="hr"><Heart className="h-4 w-4 mr-1" />Heart Rate</TabsTrigger>
          </TabsList>
          <TabsContent value="bmi"><BMICalc /></TabsContent>
          <TabsContent value="bmr"><BMRCalc /></TabsContent>
          <TabsContent value="hr"><HRCalc /></TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}

function BMICalc() {
  const [h, setH] = useState(""); const [w, setW] = useState("");
  const bmi = h && w ? Number(w) / Math.pow(Number(h) / 100, 2) : 0;
  const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : bmi ? "Obese" : "";
  return (
    <div className="glass rounded-2xl p-6 mt-4">
      <h3 className="font-semibold mb-4">Body Mass Index</h3>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Height (cm)</Label><Input value={h} onChange={(e) => setH(e.target.value)} type="number" /></div>
        <div><Label>Weight (kg)</Label><Input value={w} onChange={(e) => setW(e.target.value)} type="number" /></div>
      </div>
      {bmi > 0 && (
        <div className="mt-6 text-center">
          <div className="text-5xl font-display font-bold text-gradient">{bmi.toFixed(1)}</div>
          <div className="text-muted-foreground mt-1">{cat}</div>
        </div>
      )}
    </div>
  );
}

function BMRCalc() {
  const [age, setAge] = useState(""); const [h, setH] = useState(""); const [w, setW] = useState(""); const [g, setG] = useState("male");
  const bmr = age && h && w ? (g === "male"
    ? 10 * +w + 6.25 * +h - 5 * +age + 5
    : 10 * +w + 6.25 * +h - 5 * +age - 161) : 0;
  return (
    <div className="glass rounded-2xl p-6 mt-4">
      <h3 className="font-semibold mb-4">Basal Metabolic Rate</h3>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Age</Label><Input value={age} onChange={(e) => setAge(e.target.value)} type="number" /></div>
        <div>
          <Label>Gender</Label>
          <select value={g} onChange={(e) => setG(e.target.value)} className="w-full h-10 rounded-md border bg-input px-3">
            <option value="male">Male</option><option value="female">Female</option>
          </select>
        </div>
        <div><Label>Height (cm)</Label><Input value={h} onChange={(e) => setH(e.target.value)} type="number" /></div>
        <div><Label>Weight (kg)</Label><Input value={w} onChange={(e) => setW(e.target.value)} type="number" /></div>
      </div>
      {bmr > 0 && (
        <div className="mt-6 text-center">
          <div className="text-5xl font-display font-bold text-gradient">{Math.round(bmr)}</div>
          <div className="text-muted-foreground mt-1">calories/day at rest</div>
        </div>
      )}
    </div>
  );
}

function HRCalc() {
  const [age, setAge] = useState("");
  const max = age ? 220 - +age : 0;
  return (
    <div className="glass rounded-2xl p-6 mt-4">
      <h3 className="font-semibold mb-4">Target Heart Rate Zone</h3>
      <div><Label>Age</Label><Input value={age} onChange={(e) => setAge(e.target.value)} type="number" /></div>
      {max > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Max HR</div><div className="text-2xl font-bold">{max}</div></div>
          <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Fat burn (60%)</div><div className="text-2xl font-bold">{Math.round(max * 0.6)}</div></div>
          <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Cardio (80%)</div><div className="text-2xl font-bold">{Math.round(max * 0.8)}</div></div>
        </div>
      )}
    </div>
  );
}
