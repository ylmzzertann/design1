import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Library from "./pages/Library";
import Onboarding from "./pages/Onboarding";
import Planner from "./pages/Planner";
import ReadingMode from "./pages/ReadingMode";
import Classroom from "./pages/Classroom";
import Social from "./pages/Social";
import Recommendations from "./pages/Recommendations";
import Auth from "./pages/Auth";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/library" element={<Library />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/reading-mode" element={<ReadingMode />} />
          <Route path="/classroom" element={<Classroom />} />
          <Route path="/social" element={<Social />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/auth" element={<Auth />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
