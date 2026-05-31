import fs from "fs";
import path from "path";
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak,
} from "docx";

const ROOT = "/dev-server";
const OUT = "/mnt/documents/MediPredict_AI_Complete_Documentation.docx";

// ------- File catalog (grouped) -------
const GROUPS = [
  { title: "A. Configuration & Build", files: [
    "package.json", "vite.config.ts", "tsconfig.json", "components.json",
    "eslint.config.js", "bunfig.toml", "wrangler.jsonc", "supabase/config.toml",
  ]},
  { title: "B. Global Styles (UI Theme)", files: ["src/styles.css"] },
  { title: "C. Router Shell", files: ["src/router.tsx", "src/routes/__root.tsx"] },
  { title: "D. Page Routes (Frontend)", files: [
    "src/routes/index.tsx", "src/routes/auth.tsx", "src/routes/admin-login.tsx",
    "src/routes/admin.tsx", "src/routes/predict.tsx", "src/routes/result.$id.tsx",
    "src/routes/patients.tsx", "src/routes/history.tsx", "src/routes/dashboard.tsx",
    "src/routes/diseases.tsx", "src/routes/tools.tsx", "src/routes/emergency.tsx",
    "src/routes/about.tsx", "src/routes/contact.tsx", "src/routes/faq.tsx",
    "src/routes/profile.tsx",
  ]},
  { title: "E. Server Routes (Backend HTTP)", files: ["src/routes/api/public/setup-admin.ts"] },
  { title: "F. Layout Components", files: ["src/components/Navbar.tsx", "src/components/Footer.tsx"] },
  { title: "G. Hooks & Utilities", files: [
    "src/hooks/useAuth.ts", "src/hooks/use-mobile.tsx",
    "src/lib/utils.ts", "src/lib/diseases.ts", "src/lib/prediction.ts",
  ]},
  { title: "H. Supabase Integration (Backend Clients)", files: [
    "src/integrations/supabase/client.ts",
    "src/integrations/supabase/client.server.ts",
    "src/integrations/supabase/auth-middleware.ts",
  ]},
  { title: "I. shadcn/ui Components (Full UI Library)", files: [
    "src/components/ui/accordion.tsx","src/components/ui/alert-dialog.tsx","src/components/ui/alert.tsx",
    "src/components/ui/aspect-ratio.tsx","src/components/ui/avatar.tsx","src/components/ui/badge.tsx",
    "src/components/ui/breadcrumb.tsx","src/components/ui/button.tsx","src/components/ui/calendar.tsx",
    "src/components/ui/card.tsx","src/components/ui/carousel.tsx","src/components/ui/chart.tsx",
    "src/components/ui/checkbox.tsx","src/components/ui/collapsible.tsx","src/components/ui/command.tsx",
    "src/components/ui/context-menu.tsx","src/components/ui/dialog.tsx","src/components/ui/drawer.tsx",
    "src/components/ui/dropdown-menu.tsx","src/components/ui/form.tsx","src/components/ui/hover-card.tsx",
    "src/components/ui/input-otp.tsx","src/components/ui/input.tsx","src/components/ui/label.tsx",
    "src/components/ui/menubar.tsx","src/components/ui/navigation-menu.tsx","src/components/ui/pagination.tsx",
    "src/components/ui/popover.tsx","src/components/ui/progress.tsx","src/components/ui/radio-group.tsx",
    "src/components/ui/resizable.tsx","src/components/ui/scroll-area.tsx","src/components/ui/select.tsx",
    "src/components/ui/separator.tsx","src/components/ui/sheet.tsx","src/components/ui/sidebar.tsx",
    "src/components/ui/skeleton.tsx","src/components/ui/slider.tsx","src/components/ui/sonner.tsx",
    "src/components/ui/switch.tsx","src/components/ui/table.tsx","src/components/ui/tabs.tsx",
    "src/components/ui/textarea.tsx","src/components/ui/toggle-group.tsx","src/components/ui/toggle.tsx",
    "src/components/ui/tooltip.tsx",
  ]},
  { title: "J. Database Migrations (Backend Schema)", files: [
    "supabase/migrations/initial_schema.sql",
    "supabase/migrations/20260426041515_2a73c1aa-9646-4a5e-b609-1b5652c0832b.sql",
    "supabase/migrations/20260426041536_824b4645-b4dc-4ddb-9feb-ded26debab28.sql",
    "supabase/migrations/20260426043718_01b64dbb-98d4-4913-aee5-de130a0f92a2.sql",
    "supabase/migrations/20260429033253_1b032305-651c-49c9-8892-3a72f45b12a4.sql",
    "supabase/migrations/20260429040127_1da6b3cb-93c5-409c-bb24-84d3eae1f222.sql",
  ]},
];

const DESCRIPTIONS = {
  "package.json": "NPM manifest. Lists dependencies (React 19, TanStack Router/Start, Supabase JS, Tailwind v4, shadcn/Radix UI, framer-motion, sonner, zod) and scripts.",
  "vite.config.ts": "Vite 7 configuration. Registers TanStack Start plugin, React plugin, @ → src alias, and Cloudflare Workers SSR target.",
  "tsconfig.json": "TypeScript strict-mode compiler options and path aliases.",
  "components.json": "shadcn/ui generator config (style, alias, base color).",
  "eslint.config.js": "ESLint flat config (TS + React rules).",
  "bunfig.toml": "Bun runtime configuration.",
  "wrangler.jsonc": "Cloudflare Workers deployment config (compatibility flags, nodejs_compat).",
  "supabase/config.toml": "Supabase project ID config (auto-managed by Lovable Cloud).",
  "src/styles.css": "GLOBAL DESIGN SYSTEM. Tailwind v4 import + oklch color tokens, gradients, glow effects, glass surfaces, and dark theme. All components reference these tokens; never hardcode colors.",
  "src/router.tsx": "Creates the TanStack Router instance from the auto-generated route tree.",
  "src/routes/__root.tsx": "Root layout. Provides HTML shell, head metadata, Toaster, and <Outlet/>.",
  "src/routes/index.tsx": "Landing page. Hero section, feature grid, CTAs to Predict and Auth.",
  "src/routes/auth.tsx": "Public user sign-up/sign-in (email + password). Triggers profile auto-creation.",
  "src/routes/admin-login.tsx": "Dedicated admin portal page. Authenticates then verifies admin role; otherwise signs out.",
  "src/routes/admin.tsx": "Protected admin dashboard. Lists all users, all predictions, aggregate stats. Admin-only via RLS.",
  "src/routes/predict.tsx": "Symptom intake page. Captures patient info + symptoms, runs prediction engine, persists row, routes to result.",
  "src/routes/result.$id.tsx": "Detailed prediction result. Ranked diseases, severity, recommendations.",
  "src/routes/patients.tsx": "Patient roster grouped from past predictions.",
  "src/routes/history.tsx": "Per-user prediction history list.",
  "src/routes/dashboard.tsx": "Authenticated user home: stats and recent activity.",
  "src/routes/diseases.tsx": "Searchable catalog of diseases from local knowledge base.",
  "src/routes/tools.tsx": "Health utilities: BMI, BMR, hydration calculators.",
  "src/routes/emergency.tsx": "Emergency contacts and first-aid quick reference.",
  "src/routes/about.tsx": "Project information page.",
  "src/routes/contact.tsx": "Contact form. Inserts into the contacts table with length validation.",
  "src/routes/faq.tsx": "Frequently asked questions.",
  "src/routes/profile.tsx": "Authenticated profile editor.",
  "src/routes/api/public/setup-admin.ts": "BACKEND server route. Uses the Supabase admin client to create or reset the password for sureshmoulya32@gmail.com from the ADMIN_INITIAL_PASSWORD secret. Lives under /api/public/ to bypass auth on published sites.",
  "src/components/Navbar.tsx": "Top navigation. Persistent Admin button, mobile drawer, auth-aware Sign-In / Dashboard / Sign-Out.",
  "src/components/Footer.tsx": "Site footer with quick links.",
  "src/hooks/useAuth.ts": "Subscribes to supabase.auth.onAuthStateChange. Exposes { session, user, loading, signOut }.",
  "src/hooks/use-mobile.tsx": "Responsive helper hook to detect mobile viewport.",
  "src/lib/utils.ts": "Tailwind class merger (cn).",
  "src/lib/diseases.ts": "Local disease knowledge base — name, symptoms, severity, description, recommendations.",
  "src/lib/prediction.ts": "WEIGHTED SYMPTOM-MATCHING ENGINE. Scores each disease by symptom overlap and returns ranked candidates with confidence.",
  "src/integrations/supabase/client.ts": "Browser Supabase client (publishable key, localStorage session).",
  "src/integrations/supabase/client.server.ts": "Server-only Supabase admin client (service role, RLS bypassed).",
  "src/integrations/supabase/auth-middleware.ts": "TanStack server-fn middleware that validates the bearer token and injects the auth context.",
};

const isUI = (f) => f.startsWith("src/components/ui/");
const isMig = (f) => f.startsWith("supabase/migrations/");

const exists = (p) => { try { return fs.existsSync(path.join(ROOT, p)); } catch { return false; } };
const safeRead = (p) => { try { return fs.readFileSync(path.join(ROOT, p), "utf-8"); } catch { return "[file unavailable]"; } };

const monoStyle = { font: "Consolas", size: 16 };
const codeBlock = (text) =>
  text.split("\n").map((line) => new Paragraph({
    children: [new TextRun({ text: line || " ", ...monoStyle })],
    spacing: { after: 0 },
  }));

const describe = (f) => {
  if (DESCRIPTIONS[f]) return DESCRIPTIONS[f];
  if (isUI(f)) {
    const name = path.basename(f, ".tsx");
    return `shadcn/ui component "${name}" — accessible, themed primitive built on Radix UI. Used across the app for consistent UI.`;
  }
  if (isMig(f)) return "Database migration. Defines tables / RLS policies / functions / triggers. Apply in timestamp order.";
  return "Project file.";
};

// ---------- Build doc ----------

const titlePage = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2400, after: 400 },
    children: [new TextRun({ text: "MediPredict AI", bold: true, size: 64, color: "0E7490" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
    children: [new TextRun({ text: "Complete Project Documentation", size: 30 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
    children: [new TextRun({ text: "Frontend • Backend • Database • UI Library • Styles", size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 1200 },
    children: [new TextRun({ text: "BCA Final Year Project — Disease Prediction System", italics: true, size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: `Generated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}`, size: 20 })] }),
  new Paragraph({ children: [new PageBreak()] }),
];

const overview = [
  new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "1. Project Overview", bold: true })] }),
  new Paragraph({ children: [new TextRun("MediPredict AI is an AI-assisted disease prediction web application. The frontend is built with React 19 + TanStack Start (file-based routing on Vite 7) and styled with Tailwind v4 design tokens via the shadcn/ui component library. The backend uses Lovable Cloud (managed Supabase) for Postgres, Auth, and Row-Level Security, with TanStack server routes for any custom server-side logic. Deployed to Cloudflare Workers (edge SSR).")] }),

  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Frontend Stack")] }),
  ...["React 19 + TypeScript (strict)","TanStack Router & TanStack Start (file-based routing, SSR)","Vite 7 build pipeline","Tailwind CSS v4 with oklch design tokens","shadcn/ui (Radix-based accessible primitives)","framer-motion for animation, sonner for toasts, lucide-react icons"
  ].map((t) => new Paragraph({ children: [new TextRun(`• ${t}`)] })),

  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Backend Stack")] }),
  ...["Supabase Postgres database (managed via Lovable Cloud)","Row-Level Security on every domain table","SECURITY DEFINER SQL functions: has_role(), claim_admin(), handle_new_user()","TanStack server routes under /api/public/ for trusted server logic (admin provisioning)","Cloudflare Workers runtime for edge SSR"
  ].map((t) => new Paragraph({ children: [new TextRun(`• ${t}`)] })),

  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Database Schema")] }),
  ...[
    "profiles (id PK = auth.users.id, full_name, email) — auto-created by handle_new_user trigger",
    "predictions (user_id, symptoms[], top_disease, confidence, results JSONB, severity, patient_*) — RLS scoped to owner; admins see all",
    "user_roles (user_id, role app_role) — admin role locked to sureshmoulya32@gmail.com",
    "contacts (name, email, message) — open INSERT with length validation",
  ].map((t) => new Paragraph({ children: [new TextRun(`• ${t}`)] })),

  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Admin Access Model")] }),
  ...[
    "/admin-login is a dedicated portal page, separate from /auth.",
    "After sign-in, the page checks for the admin role via user_roles RLS; non-admin sessions are signed out.",
    "claim_admin() and handle_new_user() both hardcode the owner email — no other account can ever escalate.",
    "/api/public/setup-admin uses the service-role admin client to create or reset the owner account from a project secret (ADMIN_INITIAL_PASSWORD).",
  ].map((t) => new Paragraph({ children: [new TextRun(`• ${t}`)] })),

  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Prediction Engine")] }),
  new Paragraph({ children: [new TextRun("src/lib/prediction.ts implements weighted symptom matching against the local knowledge base in src/lib/diseases.ts. Each disease is scored by the proportion of its symptoms that match the user's selection (optionally weighted by symptom importance). Results are normalised into a confidence percentage and ranked. The top result, full ranked list, severity, and patient metadata are persisted into the predictions table.")] }),

  new Paragraph({ children: [new PageBreak()] }),
];

// TOC by group
const toc = [new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "2. Table of Contents", bold: true })] })];
let counter = 0;
for (const g of GROUPS) {
  toc.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(g.title)] }));
  for (const f of g.files) {
    if (!exists(f)) continue;
    counter++;
    toc.push(new Paragraph({ children: [new TextRun(`${String(counter).padStart(3, "0")}.  ${f}`)] }));
  }
}
toc.push(new Paragraph({ children: [new PageBreak()] }));

// File sections by group
const fileSections = [];
fileSections.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "3. Source Code (All Files)", bold: true })] }));

let n = 0;
for (const g of GROUPS) {
  fileSections.push(new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 160 },
    children: [new TextRun({ text: g.title, bold: true })] }));
  for (const f of g.files) {
    if (!exists(f)) continue;
    n++;
    fileSections.push(
      new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 280, after: 100 },
        children: [new TextRun({ text: `${n}. ${f}`, bold: true, size: 22 })] }),
      new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: describe(f), italics: true })] }),
      ...codeBlock(safeRead(f)),
      new Paragraph({ children: [new PageBreak()] }),
    );
  }
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Calibri", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: "0E7490" },
        paragraph: { spacing: { before: 360, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: "164E63" },
        paragraph: { spacing: { before: 240, after: 160 }, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: { page: {
      size: { width: 12240, height: 15840 },
      margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
    } },
    children: [...titlePage, ...overview, ...toc, ...fileSections],
  }],
});

fs.mkdirSync("/mnt/documents", { recursive: true });
const buf = await Packer.toBuffer(doc);
fs.writeFileSync(OUT, buf);
console.log(`Wrote ${OUT} (${(buf.length / 1024).toFixed(1)} KB) — ${n} files included.`);
