export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Online Payment Solutions",
        href: "/solutions#online-payments",
        description: "Accept payments across web and mobile experiences.",
      },
      {
        label: "Digital Payment Collection",
        href: "/solutions#collections",
        description: "Streamlined collection flows for recurring and one-time dues.",
      },
      {
        label: "Payment Gateway Integration",
        href: "/solutions#gateway",
        description: "Developer-friendly integration for modern checkouts.",
      },
      {
        label: "UPI Payment Experiences",
        href: "/solutions#upi",
        description: "Fast, familiar UPI-based payment journeys.",
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Payment Links",
        href: "/products#payment-links",
        description: "Share a link, get paid — no code required.",
      },
      {
        label: "QR-Based Payments",
        href: "/products#qr",
        description: "Dynamic and static QR collection for any counter.",
      },
      {
        label: "Merchant Payment Suite",
        href: "/products#merchant",
        description: "Tools built around how businesses actually operate.",
      },
      {
        label: "Payment Management",
        href: "/products#management",
        description: "Track, reconcile and understand every transaction.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "E-commerce & Retail",
        href: "/industries#ecommerce",
        description: "Checkout experiences built for online and offline retail.",
      },
      {
        label: "Education & Healthcare",
        href: "/industries#education",
        description: "Structured collections for institutions and clinics.",
      },
      {
        label: "Travel & Hospitality",
        href: "/industries#travel",
        description: "Flexible payments for bookings and on-site services.",
      },
      {
        label: "SMBs & Enterprise",
        href: "/industries#enterprise",
        description: "Scales from a single storefront to large operations.",
      },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Resources", href: "/resources" },
];

export const footerNav = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Resources", href: "/resources" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ],
  solutions: [
    { label: "Online Payment Solutions", href: "/solutions#online-payments" },
    { label: "Digital Payment Collection", href: "/solutions#collections" },
    { label: "Payment Gateway Integration", href: "/solutions#gateway" },
    { label: "UPI Payment Experiences", href: "/solutions#upi" },
    { label: "Payment Links", href: "/products#payment-links" },
    { label: "QR-Based Payments", href: "/products#qr" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund & Cancellation", href: "/refund-policy" },
    { label: "Grievance & Support", href: "/contact#grievance" },
  ],
};
