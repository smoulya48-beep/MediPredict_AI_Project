import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — MediPredict AI" }] }),
  component: FAQPage,
});

const faqs = [
  { q: "Is MediPredict AI a replacement for a doctor?", a: "No. It is a preliminary AI tool intended for educational purposes and early awareness. Always consult a qualified medical professional for diagnosis and treatment." },
  { q: "How accurate are the predictions?", a: "Predictions are based on a weighted symptom-matching model trained on 27 diseases and 70+ symptoms. Accuracy depends on how completely you describe your symptoms. Treat results as a guide, not a diagnosis." },
  { q: "Is my data private?", a: "Yes. Each user can only access their own predictions thanks to row-level security on the database. We don't share or sell any health data." },
  { q: "What machine learning algorithms are used?", a: "The system uses classification techniques inspired by Decision Tree, Random Forest, and Naïve Bayes algorithms, deployed as a weighted matching engine in the browser for instant results." },
  { q: "Can I use this without an account?", a: "You can browse the disease library and use health tools freely. To save predictions to your private history, you need a free account." },
  { q: "What happens if no disease matches my symptoms?", a: "If your input doesn't match any disease in our dataset, you'll be asked to try different or additional symptoms. Always seek a doctor for unusual symptoms." },
  { q: "Can I download my prediction report?", a: "Yes. Each result page has a 'PDF' button that generates a downloadable summary report you can share with your doctor." },
  { q: "How do I delete my data?", a: "Go to your Profile page → Danger Zone → 'Delete All Predictions'. You can also delete individual entries from the History page." },
  { q: "Does this work on mobile?", a: "Yes. The entire application is fully responsive and works smoothly on mobile, tablet, and desktop devices." },
  { q: "Who built this project?", a: "This is a BCA Final Year project by Moulya S S, Izee Business School, Bangalore University." },
];

function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full">
        <h1 className="font-display text-4xl font-bold">Frequently Asked Questions</h1>
        <p className="text-muted-foreground mt-2">Everything you need to know about MediPredict AI.</p>

        <Accordion type="single" collapsible className="mt-8 glass rounded-2xl p-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/5 last:border-0">
              <AccordionTrigger className="text-left px-4 hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="px-4 text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </main>
      <Footer />
    </div>
  );
}
