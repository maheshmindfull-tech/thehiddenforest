import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import DearPune from "./pages/DearPune";
import HiddenForestThankYou from "./pages/HiddenForestThankYou";
import { syncHiddenForestTag } from "./lib/hiddenForestTag";
import logo from "./assets/logo.png";

function CampaignHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[84px] items-center justify-center bg-[#071b13]">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
        className="cursor-pointer"
      >
        <img alt="Swastik Realty Group" className="w-32 sm:w-36 md:w-40 xl:w-44" src={logo} />
      </button>
    </header>
  );
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    syncHiddenForestTag(pathname);
  }, [pathname]);

  return (
    <div className="overflow-x-clip bg-[#071b13]">
      <CampaignHeader />
      <Routes>
        <Route path="/" element={<DearPune />} />
        <Route path="/thank-you" element={<HiddenForestThankYou />} />
        <Route path="/dear-pune" element={<Navigate to="/" replace />} />
        <Route path="/dear-pune/thank-you" element={<Navigate to="/thank-you" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
