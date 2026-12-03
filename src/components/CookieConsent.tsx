import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const GA_ID = "G-54CKTR1JLG";
const STORAGE_KEY = "otg-cookie-consent";

function loadAnalytics() {
  if (document.getElementById("ga-script")) return;
  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  const inline = document.createElement("script");
  inline.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  `;
  document.head.appendChild(inline);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted") loadAnalytics();
    else if (!stored) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, "accepted");
    loadAnalytics();
    setVisible(false);
  }
  function decline() {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-ink text-vellum border-t border-hairline-dark"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-content px-6 md:px-10 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-between">
            <p className="text-[13px] sm:text-[13.5px] text-mist">
              We use cookies for analytics to understand how visitors use this site. See our{" "}
              <Link to="/privacy" className="underline hover:text-vellum">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="grid grid-cols-2 gap-3 sm:flex shrink-0">
              <button onClick={decline} className="min-h-[44px] sm:min-h-0 text-[13px] font-medium text-mist hover:text-vellum border border-hairline-dark sm:border-0 rounded px-3 py-2">
                Decline
              </button>
              <button onClick={accept} className="min-h-[44px] sm:min-h-0 text-[13px] font-medium bg-brass text-ink px-4 py-2 rounded hover:bg-brass-light transition-colors">
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
