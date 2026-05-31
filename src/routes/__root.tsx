import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center glass rounded-2xl p-10">
        <h1 className="text-7xl font-display font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MediPredict AI — Disease Prediction System" },
      { name: "description", content: "AI-powered disease prediction system using machine learning to predict diseases from symptoms. BCA Final Year Project." },
      { name: "author", content: "Moulya S S" },
      { property: "og:title", content: "MediPredict AI — Disease Prediction System" },
      { property: "og:description", content: "AI-powered disease prediction system using machine learning to predict diseases from symptoms. BCA Final Year Project." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "MediPredict AI — Disease Prediction System" },
      { name: "twitter:description", content: "AI-powered disease prediction system using machine learning to predict diseases from symptoms. BCA Final Year Project." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/279a3ece-c236-49a3-8040-ec89a6d705a2/id-preview-71b048c3--17974a3d-498f-477f-bff8-5a37c65d0e5f.lovable.app-1777178648190.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/279a3ece-c236-49a3-8040-ec89a6d705a2/id-preview-71b048c3--17974a3d-498f-477f-bff8-5a37c65d0e5f.lovable.app-1777178648190.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  );
}
