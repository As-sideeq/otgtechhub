import { Routes, Route, useLocation, useParams, Navigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { lazy, Suspense, type ReactNode } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { CookieConsent } from "./components/CookieConsent";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Home is loaded eagerly (it's the landing page); every other route is
// code-split so the initial bundle stays light.
import Home from "./pages/Home";
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Blog = lazy(() => import("./pages/Blog"));
const Skills = lazy(() => import("./pages/Skills"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteFallback() {
  return <div className="min-h-[60vh]" aria-hidden />;
}

function PageWrapper({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// React Router can't match a partial dynamic segment like "/project-:slug",
// which is why those URLs showed the 404 page. Projects now live at
// "/project/:slug". This catch-all keeps any old "/project-<slug>" links
// working by redirecting them, and renders the 404 page for everything else.
function LegacyProjectRedirect() {
  const { legacy } = useParams();
  if (legacy?.startsWith("project-")) {
    return <Navigate to={`/project/${legacy.slice("project-".length)}`} replace />;
  }
  return <PageWrapper><NotFound /></PageWrapper>;
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-brass focus:text-ink focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <Navbar />
      <ScrollToTop />
      <main id="main-content" className="flex-1">
        <ErrorBoundary
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center text-graphite">
              Something went wrong loading this page.
            </div>
          }
        >
          <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
                <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
                <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
                <Route path="/project/:slug" element={<PageWrapper><ProjectDetail /></PageWrapper>} />
                <Route path="/case-studies" element={<PageWrapper><CaseStudies /></PageWrapper>} />
                <Route path="/testimonials" element={<PageWrapper><Testimonials /></PageWrapper>} />
                <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
                <Route path="/skills" element={<PageWrapper><Skills /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
                <Route path="/privacy" element={<PageWrapper><Privacy /></PageWrapper>} />
                <Route path="/terms" element={<PageWrapper><Terms /></PageWrapper>} />
                <Route path="/:legacy" element={<LegacyProjectRedirect />} />
                <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
