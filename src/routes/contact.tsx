import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Mail, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — MediPredict AI" }] }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(2000),
});

function ContactPage() {
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(data);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("contacts").insert(parsed.data);
    setLoading(false);
    if (error) toast.error(error.message);
    else { toast.success("Thanks! We'll get back to you."); setData({ name: "", email: "", message: "" }); }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl glass mb-3 glow-cyan">
            <MessageSquare className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-display text-4xl font-bold">Contact & Feedback</h1>
          <p className="text-muted-foreground mt-2">Have a suggestion or question? We'd love to hear from you.</p>
        </div>

        <form onSubmit={submit} className="glass rounded-2xl p-6 space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} required maxLength={100} />
          </div>
          <div>
            <Label htmlFor="email"><Mail className="inline h-3 w-3 mr-1" />Email</Label>
            <Input id="email" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} required maxLength={255} />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={5} value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} required maxLength={2000} />
            <div className="text-xs text-muted-foreground mt-1">{data.message.length}/2000</div>
          </div>
          <Button type="submit" className="w-full glow-cyan" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
