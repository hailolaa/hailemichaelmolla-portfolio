import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import Index from "./pages/Index";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import ClickBurst from "./components/comic/ClickBurst";

const queryClient = new QueryClient();

let firstCurtain = true;

/** Page-turn: a yellow then black panel wipes away on every route change (not on first load). Remounted per route via key. */
const Curtain = () => {
  const reduce = useReducedMotion();
  const [skip] = useState(() => {
    const first = firstCurtain;
    firstCurtain = false;
    return first;
  });

  if (reduce || skip) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[120]">
      {[
        { cls: "bg-primary halftone", delay: 0.12 },
        { cls: "bg-background", delay: 0 },
      ].map((l, i) => (
        <motion.div
          key={i}
          className={`absolute inset-0 origin-right ${l.cls}`}
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 12% 100%)" }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 0.7, delay: l.delay, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
    </div>
  );
};

const Shell = () => {
  const location = useLocation();
  return (
    <>
      <Curtain key={location.pathname} />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[200] -translate-y-24 bg-primary px-4 py-2 font-display text-sm font-semibold uppercase text-background focus:translate-y-0"
      >
        Skip to content
      </a>
      <Toaster />
      <ClickBurst />
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Shell />
        </BrowserRouter>
      </MotionConfig>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
