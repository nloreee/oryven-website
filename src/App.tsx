import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage.tsx";

const LIVE_DEMO_URL = "https://demo.oryven.dpdns.org";

function DemoRedirect() {
  useEffect(() => {
    window.location.replace(LIVE_DEMO_URL);
  }, []);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-canvas px-4 text-sm text-ink-secondary">
      <p>
        Reindirizzamento alla demo live…{" "}
        <a href={LIVE_DEMO_URL} className="text-accent underline">
          demo.oryven.dpdns.org
        </a>
      </p>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/demo/*" element={<DemoRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
