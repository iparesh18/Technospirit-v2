import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import SmoothScroll, { useSmoothScroll } from "@/components/layout/SmoothScroll";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/site/WhatsApp";
import { ScrollTrigger } from "@/lib/gsap";
import Home from "@/pages/Home";

const NotFound = lazy(() => import("@/pages/NotFound"));

/**
 * On a route change: start at the top (unless a hash names a section, which
 * Home handles itself), then re-measure every ScrollTrigger once the new
 * route's DOM and webfonts have settled.
 *
 * Inside the route <Suspense> boundary on purpose, so it runs when the lazy
 * chunk has actually rendered rather than when the URL changed.
 */
function ScrollSync() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) scrollTo(0, { immediate: true });

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const settle = setTimeout(() => ScrollTrigger.refresh(), 320);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
    // pathname only: a hash change on the same page is an in-page scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

function Shell() {
  return (
    <SmoothScroll>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={null}>
          <ScrollSync />
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />

          {/* Pages the single-page site replaced. Old links and search
              results land on the matching section instead of a 404. */}
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/services" element={<Navigate to="/#web-services" replace />} />
          <Route path="/why-us" element={<Navigate to="/#why-us" replace />} />
          <Route path="/capabilities" element={<Navigate to="/" replace />} />
          <Route path="/lab" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
