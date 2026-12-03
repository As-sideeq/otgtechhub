import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "../content/site";
import { Container } from "./Layout";
import { Button } from "./Button";
import { useMediaQuery } from "../hooks/useMediaQuery";

export function Navbar() {
  const { pathname } = useLocation();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuRequested, setOpen] = useState(false);
  // The full nav needs ~1280px; below that (phones, tablets, small laptops) use the menu.
  // If the window grows past that while the menu is open, the menu is treated as closed.
  const isWide = useMediaQuery("(min-width: 1280px)");
  const open = menuRequested && !isWide;
  const isHome = pathname === "/";
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 120 && latest > prev) setHidden(true);
    else setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the menu is open, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);


  const transparent = isHome && !scrolled && !open;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          transparent ? "bg-transparent" : "bg-vellum-white/90 backdrop-blur-md border-b border-hairline"
        }`}
      >
        <Container>
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "h-[60px] md:h-[68px]" : "h-16 md:h-[88px]"
            }`}
          >
            <Link
              to="/"
              className="group flex items-center gap-2.5 font-serif text-xl"
              aria-label="OTG Tech Hub home"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ease-instrument group-hover:scale-110 group-hover:rotate-6 ${
                  transparent ? "bg-vellum/90" : ""
                }`}
              >
                <img src="/logo-mark.png" alt="" className="h-8 w-8 object-contain" />
              </span>
              <span
                className={`transition-colors duration-300 ${
                  transparent ? "text-vellum group-hover:text-brass-light" : "text-ink group-hover:text-brass-dark"
                }`}
              >
                {site.name}
              </span>
            </Link>

            <nav className="hidden xl:flex items-center gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative px-3.5 py-2 text-[14px] font-medium rounded transition-all duration-300 ease-instrument hover:-translate-y-0.5 ${
                      isActive
                        ? transparent
                          ? "text-vellum"
                          : "text-ink"
                        : transparent
                          ? "text-vellum/80 hover:text-brass-light hover:bg-vellum/10"
                          : "text-graphite hover:text-brass-dark hover:bg-brass/10"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-brass"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        />
                      ) : (
                        // Hover underline: grows from the left on hover.
                        <span
                          aria-hidden
                          className="absolute bottom-0 left-3.5 right-3.5 h-[2px] origin-left scale-x-0 bg-brass transition-transform duration-300 ease-instrument group-hover:scale-x-100"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden xl:block">
              <Button to="/contact" variant="primary" tone={transparent ? "onDark" : "onLight"}>
                Book a Demo
              </Button>
            </div>

            <button
              className={`xl:hidden -mr-2.5 p-2.5 transition-transform duration-200 hover:scale-110 active:scale-95 ${
                transparent ? "text-vellum" : "text-ink"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </Container>
        {!reduce && (
          <motion.div
            className="h-[2px] bg-gradient-to-r from-brass to-brass-light origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        )}
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ink flex flex-col overflow-y-auto overscroll-contain"
            role="dialog"
            aria-modal="true"
          >
            <Container>
              <div className="flex items-center justify-between h-16 md:h-[88px]">
                <span className="flex items-center gap-2.5 font-serif text-xl text-vellum">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-vellum/90">
                    <img src="/logo-mark.png" alt="" className="h-8 w-8 object-contain" />
                  </span>
                  {site.name}
                </span>
                <button
                  className="text-vellum -mr-2.5 p-2.5 transition-transform duration-200 hover:rotate-90"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={26} strokeWidth={1.5} />
                </button>
              </div>
            </Container>
            <div className="flex-1 flex flex-col justify-center py-6">
              <Container>
                <nav className="flex flex-col gap-2">
                  {nav.map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `font-serif text-3xl sm:text-4xl block py-1.5 sm:py-2 transition-all duration-300 ease-instrument hover:translate-x-3 hover:text-brass-light ${
                            isActive ? "text-brass-light" : "text-vellum/90"
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
                <div className="mt-8 pb-6">
                  <Button to="/contact" tone="onDark">
                    Book a Demo
                  </Button>
                </div>
              </Container>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
