import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ComingSoon2 from "./pages/ComingSoon2";
import ComingSoon4 from "./pages/ComingSoon4";
import ComingSoonThankYou from "./pages/ComingSoonThankYou";
import DearPune from "./pages/DearPune";
import HiddenForestThankYou from "./pages/HiddenForestThankYou";
import { syncHiddenForestTag } from "./lib/hiddenForestTag";
import logo from "./assets/logo.png";

function CampaignHeader({ pathname }) {
  const backgroundColor = pathname.startsWith("/coming-soon2")
    ? "#2b1710"
    : pathname.startsWith("/coming-soon4")
      ? "#1f3329"
      : "#071b13";

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex h-[84px] items-center justify-center"
      style={{ backgroundColor }}
    >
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
      <CampaignHeader pathname={pathname} />
      <Routes>
        <Route path="/" element={<DearPune />} />
        <Route path="/thank-you" element={<HiddenForestThankYou />} />
        <Route path="/dear-pune" element={<Navigate to="/" replace />} />
        <Route path="/dear-pune/thank-you" element={<Navigate to="/thank-you" replace />} />
        <Route path="/coming-soon2" element={<ComingSoon2 />} />
        <Route path="/coming-soon4" element={<ComingSoon4 />} />
        <Route path="/coming-soon/thank-you" element={<ComingSoonThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
