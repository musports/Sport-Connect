import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { CoachesPage } from "./pages/CoachesPage";
import { EventsPage } from "./pages/EventsPage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { Toaster } from "@/components/ui/toaster";

const PUBLISHABLE_KEY = "pk_test_b2JsaWdpbmctb3Jpb2xlLTE1LmNsZXJrLmFjY291bnRzLmRldiQ";

function AppInner() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/coaches" element={<CoachesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <ClerkProvider 
      publishableKey={PUBLISHABLE_KEY}
      appearance={{
        elements: {
          formButtonPrimary: 
            "bg-primary hover:bg-primary/90 text-sm normal-case",
          card: "shadow-lg",
          headerTitle: "text-2xl font-bold",
          headerSubtitle: "text-muted-foreground",
          socialButtonsBlockButton: "border-input hover:bg-accent",
          formFieldLabel: "text-sm font-medium",
          footerActionLink: "text-primary hover:text-primary/90",
        },
        layout: {
          socialButtonsPlacement: "bottom",
          socialButtonsVariant: "blockButton",
        },
      }}
    >
      <AppInner />
    </ClerkProvider>
  );
}
