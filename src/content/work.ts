export type Project = {
  slug: string;
  name: string;
  category: "Retail" | "Furniture" | "Manufacturing" | "AR/VR";
  tech: string[];
  summary: string;
  hasDetailPage: boolean;
};

export const projects: Project[] = [
  {
    slug: "fire-extinguisher",
    name: "Fire Extinguisher Builder",
    category: "Manufacturing",
    tech: ["Three.js", "WebGL", "Shopify"],
    summary:
      "A real-time configurator for OEM Extinguishers — model, colour, size and mounting, matched to any car's paint code.",
    hasDetailPage: true,
  },
  {
    slug: "elite-glute",
    name: "Elite Glute Configurator",
    category: "Manufacturing",
    tech: ["Three.js", "WebGL", "React"],
    summary:
      "A gym-apparatus configurator for Elite Glute Isolator — frame colour, resistance level and accessory add-ons.",
    hasDetailPage: true,
  },
  {
    slug: "ring-builder",
    name: "Ring Builder",
    category: "Retail",
    tech: ["Three.js", "WebGL", "React Three Fiber"],
    summary:
      "A bespoke ring configurator for De Wael Jewellery Atelier — stone shape, metal colour, band style and halo, in photorealistic PBR.",
    hasDetailPage: true,
  },
  {
    slug: "furniture-viewer",
    name: "Furniture Viewer",
    category: "Furniture",
    tech: ["Three.js"],
    summary: "A real-time viewer for upholstered furniture, built for online showrooms.",
    hasDetailPage: false,
  },
  {
    slug: "industrial-parts",
    name: "Industrial Parts",
    category: "Manufacturing",
    tech: ["WebGL"],
    summary: "A configurator handling complex industrial components with hundreds of variants.",
    hasDetailPage: false,
  },
  {
    slug: "lighting-builder",
    name: "Lighting Builder",
    category: "Retail",
    tech: ["Real-time"],
    summary: "A fixture-and-finish builder for a retail lighting brand.",
    hasDetailPage: false,
  },
  {
    slug: "automotive-configurator",
    name: "Automotive Configurator",
    category: "Manufacturing",
    tech: ["Three.js"],
    summary: "A trim-and-colour configurator built for an automotive parts manufacturer.",
    hasDetailPage: false,
  },
  {
    slug: "jewellery-customiser",
    name: "Jewellery Customiser",
    category: "AR/VR",
    tech: ["WebXR"],
    summary: "An AR-enabled customiser that lets customers preview jewellery in real-world scale.",
    hasDetailPage: false,
  },
];

export const projectDetails: Record<
  string,
  {
    industry: string;
    title: string;
    summary: string;
    tech: string[];
    live?: string;
    results: { value: string; label: string }[];
    narrative: string[];
    client: string;
    deliverable: string;
    features: string[];
  }
> = {
  "fire-extinguisher": {
    industry: "Manufacturing",
    title: "Fire Extinguisher Builder",
    summary:
      "A real-time 3D fire extinguisher configurator built for OEM Extinguishers — customise model, colour, size and mounting in the browser, with zero plugins.",
    tech: ["Three.js", "WebGL", "React", "Shopify"],
    live: "oemextinguishers.netlify.app/configurator",
    results: [
      { value: "+40%", label: "Increase in sales after launch" },
      { value: "3×", label: "More time on product page" },
      { value: "−35%", label: "Reduction in customer enquiries" },
    ],
    narrative: [
      "Flat product photography did not communicate the range of options, causing confusion, phone enquiries, and lost sales.",
      "OTG Tech Hub built a Three.js and WebGL configurator integrated directly into the Shopify storefront. Customers rotate, zoom and customise in real time — choosing models, colours, sizes and mounting brackets — with the price updating live.",
      "The result was an immediate sales uplift, fewer pre-purchase enquiries, and a clearly differentiated buying experience.",
    ],
    client: "OEM Extinguishers",
    deliverable: "3D Configurator + Shopify Integration",
    features: [
      "Real-time 3D rendering",
      "Live customisation",
      "Shopify storefront integration",
      "Mobile optimised",
      "360° product view",
      "Fast load time",
    ],
  },
  "elite-glute": {
    industry: "Gym Apparatus Manufacturing",
    title: "Elite Glute Configurator",
    summary:
      "A real-time 3D configurator for Elite Glute Isolator — customise frame colour, resistance level and accessory add-ons in the browser, with zero plugins.",
    tech: ["Three.js", "WebGL", "React", "Linkuweb"],
    live: "gluteconfigurator.netlify.app",
    results: [
      { value: "+35%", label: "Increase in sales after launch" },
      { value: "2.5×", label: "More time on product page" },
      { value: "−30%", label: "Reduction in enquiries" },
    ],
    narrative: [
      "Founder Jarrod Weymar needed buyers to visualise and configure gym apparatus before ordering. Static photos did not convey the range of frame colours, resistance settings and accessories on offer.",
      "OTG Tech Hub built a Three.js and WebGL configurator inside a custom React storefront. Customers rotate, zoom and customise every visual detail with instant feedback.",
      "The result was higher conversion, longer engagement, and far fewer pre-sale questions.",
    ],
    client: "Elite Glute Isolator (Jarrod Weymar)",
    deliverable: "3D Configurator + React Storefront",
    features: [
      "Real-time 3D rendering",
      "Live customisation",
      "React storefront integration",
      "Mobile optimised",
      "360° product view",
      "Fast load time",
    ],
  },
  "ring-builder": {
    industry: "Luxury Jewellery / Retail — Belgium",
    title: "Ring Builder",
    summary:
      "A bespoke 3D ring configurator built for De Wael Jewellery Atelier — customise stone shape, stone size, metal colour, band style, side stones and halo in photorealistic PBR, in the browser.",
    tech: ["Three.js", "WebGL", "React Three Fiber", "Squarespace", "PBR Materials"],
    live: "huisdewael.netlify.app/rings",
    results: [
      { value: "−65%", label: "Design revision requests" },
      { value: "+45%", label: "Bespoke order conversions" },
      { value: "4×", label: "Engagement on product pages" },
    ],
    narrative: [
      "Owner Matthias needed customers to design bespoke rings online — choosing stone shape, stone size, metal colour, band style, side stones and halo — because email-and-sketch revisions were slow, costly, and sometimes came after production had already begun.",
      "OTG Tech Hub built a real-time 3D ring configurator with photorealistic PBR materials — accurate metal reflections and gem refraction — embedded directly in the Squarespace storefront via Code Blocks.",
      "The result was far fewer revision requests, a sharp rise in bespoke order conversions, and customers spending far longer engaging with the product before ordering.",
    ],
    client: "De Wael Jewellery Atelier (Matthias)",
    deliverable: "3D Ring Configurator + Squarespace Embed",
    features: [
      "Real-time 3D rendering",
      "Photorealistic PBR materials",
      "Squarespace Code Block embed",
      "Mobile optimised",
      "360° product view",
      "Fast load time",
    ],
  },
};

export const caseStudies = [
  {
    slug: "oem-extinguishers",
    company: "OEM Extinguishers",
    industry: "Automotive Safety / Manufacturing",
    challenge:
      "OEM Extinguishers sells high-end fire extinguishers fitted for luxury cars such as Porsche and BMW. Customers wanted the extinguisher to match their car's exact paint colour code and to see how it looked mounted on the bucket seat. Static photos caused hesitation, long sales cycles and repeated back-and-forth enquiries.",
    solution:
      "A real-time 3D configurator where customers select a Porsche or BMW colour code — or any custom colour — and watch the extinguisher update live, then preview it mounted on a bucket seat before checkout.",
    tech: ["Three.js", "WebGL", "React", "Shopify", "PBR Materials"],
    results: [
      { value: "+40%", label: "Increase in sales" },
      { value: "−50%", label: "Pre-sale enquiries" },
      { value: "3×", label: "Time on product page" },
    ],
  },
  {
    slug: "elite-glute-isolator",
    company: "Elite Glute Isolator",
    industry: "Gym Apparatus Manufacturing",
    challenge:
      "Founder Jarrod Weymar sells premium gym apparatus. Customers wanted to personalise seat colour, upright pole finish and other visual details, but could not visualise the result — causing uncertainty, hesitation and post-purchase disappointment.",
    solution:
      "A fully interactive 3D configurator to customise every colour element in real time, zoom in, rotate 360°, and preview the exact finished product before ordering.",
    tech: ["Three.js", "WebGL", "React", "Linkuweb", "360° View"],
    results: [
      { value: "+35%", label: "Increase in sales" },
      { value: "2.5×", label: "Time on product page" },
      { value: "−30%", label: "Post-purchase complaints" },
    ],
  },
  {
    slug: "de-wael-jewellery-atelier",
    company: "De Wael Jewellery Atelier",
    industry: "Luxury Jewellery / Retail — Belgium",
    challenge:
      "Matthias needed customers to design bespoke rings online — stone shape, stone size, metal colour, band style, side stones and halo — because email-and-sketch revisions were slow, costly, and sometimes came after production had begun.",
    solution:
      "A real-time 3D ring configurator with photorealistic PBR materials, embedded directly in the Squarespace storefront via Code Blocks.",
    tech: ["Three.js", "WebGL", "Squarespace", "PBR Materials", "React Three Fiber"],
    results: [
      { value: "−65%", label: "Design revision requests" },
      { value: "+45%", label: "Bespoke order conversions" },
      { value: "4×", label: "Engagement on product pages" },
    ],
  },
];

export const testimonials = [
  {
    name: "Jarrod Weymar",
    role: "CEO, Elite Fitness Training",
    quote:
      "OTG Tech Hub completely transformed how our customers interact with our products online. The 3D configurator lets them personalise every detail before ordering — the result has been a noticeable jump in sales and a dramatic drop in post-purchase complaints.",
    tag: "Gym Equipment · Configurator",
  },
  {
    name: "Tyler",
    role: "CEO, OEM Extinguishers — Automotive Safety",
    quote:
      "Our customers can now select their exact Porsche or BMW colour code and see how the extinguisher looks mounted on their bucket seat — in real time. The impact on our sales and customer confidence has been remarkable.",
    tag: "Automotive Part · Configurator",
  },
  {
    name: "David Kim",
    role: "CEO, LuxeLighting Co.",
    quote:
      "We were sceptical about the ROI of a 3D configurator for lighting products. Three months after launch, our average order value had gone up 28%. Completely converted now.",
    tag: "Retail · Product Builder",
  },
  {
    name: "Sofia Reyes",
    role: "E-commerce Lead, Moda Jewels",
    quote:
      "The jewellery customiser OTG built for us is genuinely beautiful. Our customers spend an average of 6 minutes in the configurator before adding to cart. That kind of engagement is unheard of for us.",
    tag: "Jewellery · AR/VR",
  },
  {
    name: "Marcus Taylor",
    role: "Head of Product, IndustrialBuild Ltd.",
    quote:
      "We needed a configurator for complex industrial parts with hundreds of variants. OTG handled the scope without breaking a sweat. The delivery timeline was kept throughout. Solid team.",
    tag: "Manufacturing · WebGL",
  },
  {
    name: "Fatima Nwosu",
    role: "Digital Director, HomeForm Nigeria",
    quote:
      "As a Nigerian brand, we weren't sure if a 3D configurator was for us. OTG proved us completely wrong. The tool works flawlessly on mobile, even on slower connections. Our customers are obsessed.",
    tag: "Furniture · 360° Viewer",
  },
];

export type BlogPost = {
  /** Also the fallback cover filename: public/images/blog/<slug>.jpg */
  slug: string;
  title: string;
  excerpt: string;
  /** Full month and year, e.g. "August 2026". The blog page shows it shortened. */
  date: string;
  readTime: string;
  /** "LinkedIn" gets the LinkedIn-blue pill; any other label gets the navy pill. */
  category: string;
  external: boolean;
  /** Where the card links to. Without it the card is not clickable. */
  href?: string;
  /** Cover image URL. Without it the page looks for public/images/blog/<slug>.jpg, then shows a placeholder. */
  image?: string;
};

// Copied from https://otgtechhubllc.com/blog
export const blogPosts: BlogPost[] = [
  {
    slug: "what-should-a-3d-configurator-include",
    title: "What Should a 3D Product Configurator Include? 10 Essential Features for Modern Businesses",
    excerpt:
      "Not all 3D configurators are built equal. Here are the 10 essential features every modern product configurator needs to actually drive sales, reduce returns, and keep customers engaged.",
    date: "August 2026",
    // The live site shows "206 min read" for this post, which looks like a typo.
    readTime: "6 min",
    category: "LinkedIn",
    external: true,
    href: "https://www.linkedin.com/pulse/what-should-3d-product-configurator-include-10-modern-sodiq-adewale-ig4lc/",
    image: "https://res.cloudinary.com/dcluwovzm/image/upload/v1786379528/10_8_26_ya5jp3.png",
  },
  {
    slug: "how-long-to-build-a-3d-configurator",
    title: "How Long Does It Take to Build a 3D Product Configurator?",
    excerpt:
      "Timeline depends on complexity, asset quality, and integration requirements. We break down exactly how long each stage takes — from scoping to launch — so you can plan your project with confidence.",
    date: "August 2026",
    readTime: "5 min",
    category: "LinkedIn",
    external: true,
    href: "https://www.linkedin.com/pulse/how-long-does-take-build-3d-product-configurator-sodiq-adewale-pomlc/",
    image: "https://res.cloudinary.com/dcluwovzm/image/upload/v1786372131/3d_product_configurator_article_post_cqd2lv.png",
  },
  {
    slug: "why-ecommerce-stores-lose-sales",
    title: "Why Most eCommerce Stores Lose Sales Before Customers Even Reach Checkout",
    excerpt:
      "Most eCommerce brands focus on checkout optimisation — but the real sales problem happens much earlier. Here's what's quietly killing conversions before customers even get that far.",
    date: "July 2026",
    readTime: "5 min",
    category: "LinkedIn",
    external: true,
    href: "https://www.linkedin.com/pulse/why-most-ecommerce-stores-lose-sales-before-customers-sodiq-adewale-twege/",
    image: "https://res.cloudinary.com/dcluwovzm/image/upload/v1784336634/3d_product_configuration_article_bxl6xm.png",
  },
  {
    slug: "3d-configurator-cost-2026",
    title: "How Much Does a 3D Product Configurator Cost in 2026?",
    excerpt:
      "Pricing for a 3D configurator depends on complexity, platform integration, and scope. We break down what really drives the cost — and how to budget for one in 2026.",
    date: "June 2026",
    readTime: "4 min",
    category: "LinkedIn",
    external: true,
    href: "https://www.linkedin.com/pulse/how-much-does-3d-product-configurator-cost-2026-adebisi-sodiq-adewale-wlgqe/",
    image: "https://res.cloudinary.com/dcluwovzm/image/upload/v1782738835/ChatGPT_Image_Jun_29_2026_02_06_18_PM_pfvluy.png",
  },
  {
    slug: "hire-3d-configurator-developer-nigeria",
    title: "How to Hire a 3D Product Configurator Developer in Nigeria",
    excerpt:
      "Finding the right developer for your 3D configurator project in Nigeria takes more than a quick search. Here's what to look for, what to ask, and red flags to avoid.",
    date: "June 2026",
    readTime: "4 min",
    category: "LinkedIn",
    external: true,
    href: "https://www.linkedin.com/pulse/how-hire-3d-product-configurator-developer-nigeria-sodiq-adewale-e69ie/",
    image: "https://res.cloudinary.com/dcluwovzm/image/upload/v1782738842/ChatGPT_Image_Jun_29_2026_02_12_25_PM_fsgpce.png",
  },
  {
    slug: "3d-configurators-reduce-returns",
    title: "Why 3D configurators reduce return rates by up to 60%",
    excerpt:
      "Returns are the silent killer of e-commerce margins. We break down the psychology behind why interactive 3D experiences give customers the confidence to keep what they buy.",
    date: "June 2026",
    readTime: "5 min",
    category: "E-commerce",
    external: false,
  },
  {
    slug: "webgl-vs-unity-webgl",
    title: "WebGL vs Unity WebGL: which is right for your project?",
    excerpt:
      "Both can power a browser-based 3D configurator — but they serve very different needs. Here's how to choose based on complexity, load time, and team capability.",
    date: "May 2026",
    readTime: "7 min",
    category: "Tech",
    external: false,
  },
  {
    slug: "ar-product-viewers-furniture-retail",
    title: "How AR product viewers are changing furniture retail",
    excerpt:
      "The biggest barrier to buying furniture online is not price — it's uncertainty about fit and scale. AR product viewers are solving that, and the numbers are compelling.",
    date: "April 2026",
    readTime: "4 min",
    category: "AR/VR",
    external: false,
  },
  {
    slug: "pbr-materials-explained",
    title: "PBR materials explained: why your 3D products need to look real",
    excerpt:
      "Physically Based Rendering is what separates a configurator that converts from one that just looks \"pretty.\" A deep-dive into how we approach material quality.",
    date: "March 2026",
    readTime: "6 min",
    category: "3D",
    external: false,
  },
  {
    slug: "shopify-threejs-integration",
    title: "Shopify + Three.js: our integration architecture in practice",
    excerpt:
      "A technical walkthrough of how we wire up a Three.js configurator to Shopify's Storefront API — including variant sync, cart events, and performance tuning.",
    date: "February 2026",
    readTime: "8 min",
    category: "E-commerce",
    external: false,
  },
  {
    slug: "roi-case-for-3d-configurators",
    title: "The ROI case for 3D configurators: a framework for decision makers",
    excerpt:
      "How do you build a business case for interactive 3D? We share the metrics framework we use with clients to model expected return before a single line of code is written.",
    date: "January 2026",
    readTime: "5 min",
    category: "Strategy",
    external: false,
  },
];
