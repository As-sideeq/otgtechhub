export const site = {
  name: "OTG Tech Hub",
  tagline: "Interactive 3D experiences that close the sale",
  description:
    "We build real-time product configurators for e-commerce, retail, and manufacturing — no plugins required.",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

// NOTE: verify these figures before launch — carried over from the previous site.
export const stats = [
  { value: 40, suffix: "+", label: "Projects delivered" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 5, suffix: "+", label: "Years of experience" },
  { value: 3, suffix: "", label: "Continents served" },
];

export const capabilities = [
  "3D Model for Web",
  "3D Product Model",
  "WebGL",
  "Three.js",
  "Real-time Rendering",
  "AR-ready",
  "Mobile Optimised",
  "E-commerce Integration",
];

export const contact = {
  email: "otgdevops001@gmail.com",
  whatsapp: "https://wa.me/2348139497849",
  whatsappDisplay: "+234 813 949 7849",
  location: "United States & Nigeria — remote-first, global clients",
  responseTime: "We reply within 24 hours on business days.",
  social: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "X", href: "https://x.com/otgtechhub" },
    { label: "Instagram", href: "https://instagram.com/otgdesign.tech" },
  ],
};

export const footerColumns = {
  pages: nav,
  services: [
    { label: "Product Configurators", to: "/services" },
    { label: "AR Product Viewers", to: "/services" },
    { label: "360° Model Viewers", to: "/services" },
    { label: "E-commerce Integration", to: "/services" },
  ],
};
