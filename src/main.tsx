import { Toaster } from "@/components/ui/sonner";
import { RequireAuth } from "@/components/RequireAuth";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import React, { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

// Lazy load route components for better code splitting
const Landing = lazy(() => import("./pages/Landing.tsx"));
const AuthPage = lazy(() => import("./pages/Auth.tsx"));
const JardinDemo = lazy(() => import("./pages/JardinDemo.tsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Privacy = lazy(() => import("./pages/Privacy.tsx"));

// Simple loading fallback for route transitions
function RouteLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-muted-foreground">Loading...</div>
    </div>
  );
}

/** Hard guard so runtime errors never leave the preview as a blank page. */
class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string; stack: string }
> {
  state = { hasError: false, message: "", stack: "" };
  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error.message || "Unknown runtime error",
      stack: error.stack || "",
    };
  }
  componentDidCatch(err: Error) {
    console.error("[Preview] Root crash:", err);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-6">
          <div className="max-w-lg text-center">
            <p className="text-sm font-semibold">Preview runtime error</p>
            <p className="mt-2 text-xs text-muted-foreground wrap-break-words">
              {this.state.message}
            </p>
            {this.state.stack && (
              <pre className="mt-3 text-left text-[10px] leading-4 text-muted-foreground/80 max-h-40 overflow-auto rounded border border-border/60 p-2">
                {this.state.stack}
              </pre>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Si VITE_CONVEX_PROXY_URL est défini (proxy Cloudflare, voir
// cloudflare/convex-proxy/README.md), l'app passe par lui plutôt que par
// *.convex.cloud, que certains antivirus bloquent.
const convexProxyUrl = import.meta.env.VITE_CONVEX_PROXY_URL as
  | string
  | undefined;
const convexUrl =
  convexProxyUrl || (import.meta.env.VITE_CONVEX_URL as string | undefined);
// Sans adresse Convex (ex. aperçu Vercel sans variables), ConvexReactClient
// plante avant le premier rendu : la page reste blanche. On garde alors au
// moins les pages qui n'ont pas besoin de Convex (comme /jardin).
const convex = convexUrl
  ? new ConvexReactClient(convexUrl, {
      skipConvexDeploymentUrlCheck: Boolean(convexProxyUrl),
    })
  : null;

function NoConvexApp() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/jardin" element={<JardinDemo />} />
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center p-6 text-center text-sm text-muted-foreground">
                Configuration manquante (VITE_CONVEX_URL) : seule la page
                /jardin est disponible sur cet aperçu.
              </div>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootErrorBoundary>
      {!convex ? (
        <NoConvexApp />
      ) : (
        <ConvexAuthProvider client={convex}>
          <BrowserRouter>
            <Suspense fallback={<RouteLoading />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route
                  path="/auth"
                  element={<AuthPage redirectAfterAuth="/dashboard" />}
                />
                <Route
                  path="/dashboard"
                  element={
                    <RequireAuth>
                      <Dashboard />
                    </RequireAuth>
                  }
                />
                <Route path="/confidentialite" element={<Privacy />} />
                <Route path="/jardin" element={<JardinDemo />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
          <Toaster />
        </ConvexAuthProvider>
      )}
    </RootErrorBoundary>
  </StrictMode>,
);
