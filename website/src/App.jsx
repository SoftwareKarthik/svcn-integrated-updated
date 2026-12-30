import VisionMission from "./pages/VisionMission";
import PrincipalPage from "./pages/PrincipalPage";
import Careers from "./pages/Careers";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollTop from "./components/layout/ScrollTop";
import AnnouncementTicker from "./sections/AnnouncementTicker";
import Home from "./pages/Home";
import DepartmentPage from "./pages/DepartmentPage";
import PortalContentPage from "./pages/PortalContentPage";
import ErpRedirect from "./components/common/ErpRedirect";
import { LEGACY_PORTAL_PATHS } from "./data/erp";

function ResetScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    window.requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    });
  }, [pathname, hash]);
  return null;
}

function Preloader() {
  const [visible, setVisible] = useState(true);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    const minimumVisibleMs = 1400;
    let hideTimer;
    let removeTimer;
    let fallbackTimer;
    let hideScheduled = false;
    const hide = () => {
      if (hideScheduled) return;
      hideScheduled = true;
      window.clearTimeout(fallbackTimer);
      hideTimer = window.setTimeout(() => {
        setHiding(true);
        removeTimer = window.setTimeout(() => setVisible(false), 650);
      }, Math.max(0, minimumVisibleMs - (performance.now() - startedAt)));
    };
    if (document.readyState === "complete") hide();
    else {
      window.addEventListener("load", hide, { once: true });
      fallbackTimer = window.setTimeout(hide, 4500);
    }
    return () => {
      window.removeEventListener("load", hide);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return visible ? (
    <div className={`preloaders ${hiding ? "is-hiding" : ""}`} aria-label="Loading Sree Venkateswara College of Engineering" role="status">
      <div className="sx">
        <span className="sx-emblem"><img src="/img/svcn-official-emblem.png" alt="" width="112" height="111" /></span>
        <h1>Sree Venkateswara <span>College of Engineering</span></h1>
        <p>An Autonomous Institution · Nellore</p>
        <span className="sx-bar" aria-hidden="true"><span /></span>
      </div>
    </div>
  ) : null;
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ResetScroll />
      <Preloader />
      <Routes>
        <Route path="/" element={<><Navbar /><AnnouncementTicker /><Home /><Footer /><ScrollTop /></>} />
        <Route path="/about/vision-mission" element={<><Navbar /><AnnouncementTicker /><VisionMission /><Footer /><ScrollTop /></>} />
        <Route path="/about/principal" element={<><Navbar /><AnnouncementTicker /><PrincipalPage /><Footer /><ScrollTop /></>} />
        <Route path="/careers/:type?" element={<><Navbar /><AnnouncementTicker /><Careers /><Footer /><ScrollTop /></>} />
        <Route path="/departments/:slug" element={<><Navbar /><AnnouncementTicker /><DepartmentPage /><Footer /><ScrollTop /></>} />
        {/* Old portal addresses (bookmarks) open the ERP sign-in. */}
        {LEGACY_PORTAL_PATHS.map(([path, role]) => (
          <Route key={path} path={`${path}/*`} element={<ErpRedirect role={role} />} />
        ))}
        <Route path="*" element={<><Navbar /><AnnouncementTicker /><PortalContentPage /><Footer /><ScrollTop /></>} />
      </Routes>
    </BrowserRouter>
  );
}
