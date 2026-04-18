import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import { initializeStore } from "@/lib/store";

const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/Home"));
const NaturalDiamonds = lazy(() => import("@/pages/NaturalDiamonds"));
const LabGrownDiamonds = lazy(() => import("@/pages/LabGrownDiamonds"));
const Jewelry = lazy(() => import("@/pages/Jewelry"));
const RequestInquiry = lazy(() => import("@/pages/RequestInquiry"));
const ProductDetails = lazy(() => import("@/pages/ProductDetails"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Admin = lazy(() => import("@/pages/Admin"));

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const queryClient = new QueryClient();

function RouteLoader() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center text-primary/60 text-xs uppercase tracking-widest">
      Loading...
    </div>
  );
}

function AppShell() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);

  if (isAdmin) {
    return (
      <Suspense fallback={<RouteLoader />}>
        <AnimatePresence mode="wait">
          <Switch>
            <Route path="/admin" component={Admin} />
          </Switch>
        </AnimatePresence>
      </Suspense>
    );
  }

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<RouteLoader />}>
          <AnimatePresence mode="wait">
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/natural-diamonds" component={NaturalDiamonds} />
              <Route path="/lab-grown-diamonds" component={LabGrownDiamonds} />
              <Route path="/jewelry" component={Jewelry} />
              <Route path="/product/:kind/:id" component={ProductDetails} />
              <Route path="/request-inquiry" component={RequestInquiry} />
              <Route path="/about" component={About} />
              <Route path="/contact" component={Contact} />
              <Route component={NotFound} />
            </Switch>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  useEffect(() => {
    initializeStore().catch(() => undefined);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppShell />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
