/**
 * Centralised marketing content for ClearRupee.
 *
 * NOTE ON SERVICES: The solution and product categories below describe the
 * payment experiences ClearRupee focuses on. They are intentionally kept in a
 * single file so the owner can easily enable, disable or reword any offering.
 * Publish only the services the business actually provides or is authorized to
 * provide — keep unconfirmed offerings commented out until approved.
 */

import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Wallet,
  Plug,
  Smartphone,
  Link2,
  QrCode,
  Store,
  LayoutDashboard,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Plane,
  Landmark,
  Building2,
  Rocket,
  ShieldCheck,
  Lock,
  Activity,
  EyeOff,
  Scale,
  Target,
  Cpu,
  Sparkles,
  MessagesSquare,
  TrendingUp,
  Headphones,
} from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  anchor?: string;
};

export const solutions: Feature[] = [
  {
    icon: Globe,
    title: "Online Payment Solutions",
    description:
      "Accept digital payments across web and mobile with experiences designed to feel effortless for your customers.",
    anchor: "online-payments",
  },
  {
    icon: Wallet,
    title: "Digital Payment Collection",
    description:
      "Collect one-time and recurring payments through structured, trackable collection flows.",
    anchor: "collections",
  },
  {
    icon: Plug,
    title: "Payment Gateway Integration",
    description:
      "Developer-friendly integration options that fit neatly into modern checkout journeys.",
    anchor: "gateway",
  },
  {
    icon: Smartphone,
    title: "UPI Payment Experiences",
    description:
      "Fast, familiar UPI-based payment journeys your customers already know and trust.",
    anchor: "upi",
  },
  {
    icon: Link2,
    title: "Payment Links",
    description:
      "Request payments by sharing a secure link — no technical setup required.",
    anchor: "payment-links",
  },
  {
    icon: QrCode,
    title: "QR-Based Payments",
    description:
      "Static and dynamic QR experiences for counters, invoices and in-person collection.",
    anchor: "qr",
  },
  {
    icon: Store,
    title: "Merchant Payment Solutions",
    description:
      "Thoughtful tools built around how real businesses operate day to day.",
    anchor: "merchant",
  },
  {
    icon: LayoutDashboard,
    title: "Payment Management",
    description:
      "Track, reconcile and understand every transaction from one organised view.",
    anchor: "management",
  },
];

export const products: Feature[] = [
  {
    icon: Link2,
    title: "Payment Links",
    description:
      "Generate a secure payment link and share it over chat, email or social — your customer pays in a few taps, and you see the status instantly.",
    anchor: "payment-links",
  },
  {
    icon: QrCode,
    title: "QR-Based Payments",
    description:
      "Create static or dynamic QR codes for storefronts, invoices and events. Customers scan, pay and confirm — no hardware lock-in.",
    anchor: "qr",
  },
  {
    icon: Store,
    title: "Merchant Payment Suite",
    description:
      "A focused toolkit for merchants: accept payments, organise collections and keep a clear record of every settlement.",
    anchor: "merchant",
  },
  {
    icon: LayoutDashboard,
    title: "Payment Management",
    description:
      "A structured workspace to monitor transaction activity, review statuses and keep reconciliation simple.",
    anchor: "management",
  },
];

export type Industry = {
  icon: LucideIcon;
  title: string;
  description: string;
  anchor: string;
  image: string;
  imageAlt: string;
};

/** Industry imagery is verified against the image CDN at build time. */
export const industries: Industry[] = [
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description:
      "Smooth, trustworthy checkout experiences that help online stores convert more carts into completed orders.",
    anchor: "ecommerce",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A person shopping online and preparing to pay on a laptop",
  },
  {
    icon: Store,
    title: "Retail & Shopping",
    description:
      "In-store and counter payment experiences for retailers who want fast, reliable collection.",
    anchor: "retail",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Interior of a modern retail store",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Structured fee collection and digital payment flows for schools, institutes and ed-tech platforms.",
    anchor: "education",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Students at an education institution",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Simple, respectful payment experiences for clinics, diagnostic centres and health services.",
    anchor: "healthcare",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A healthcare professional at a modern facility",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description:
      "Flexible payments for bookings, stays and on-site services across the travel journey.",
    anchor: "travel",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A modern hotel reception and hospitality setting",
  },
  {
    icon: Landmark,
    title: "Financial Services",
    description:
      "Dependable digital payment experiences for finance-focused businesses and service providers.",
    anchor: "financial-services",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Financial services professional reviewing figures",
  },
  {
    icon: Rocket,
    title: "Small & Medium Businesses",
    description:
      "Accessible tools that help growing businesses accept and manage payments with confidence.",
    anchor: "smb",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Small business team collaborating in an office",
  },
  {
    icon: Building2,
    title: "Enterprise Businesses",
    description:
      "Scalable payment infrastructure designed to support larger, multi-location operations.",
    anchor: "enterprise",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern enterprise office environment",
  },
];

export const securityTopics: Feature[] = [
  {
    icon: Lock,
    title: "Data Protection",
    description:
      "We treat the information entrusted to us with care and build our experiences around protecting it.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment Experiences",
    description:
      "Payment journeys are designed with security-minded practices at every step of the flow.",
  },
  {
    icon: Activity,
    title: "Transaction Monitoring",
    description:
      "Transaction activity is organised so irregularities are easier to notice and review.",
  },
  {
    icon: EyeOff,
    title: "Privacy",
    description:
      "We aim to collect only what is needed and to be clear about how information is used.",
  },
  {
    icon: Scale,
    title: "Responsible Financial Technology",
    description:
      "We believe good financial technology should be transparent, considered and accountable.",
  },
];

export const whyFeatures: Feature[] = [
  {
    icon: Target,
    title: "Business-Focused Approach",
    description:
      "We start from your business goals and shape payment experiences around them — not the other way around.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    description:
      "A technology-first mindset keeps our solutions current, capable and ready to evolve.",
  },
  {
    icon: Sparkles,
    title: "Seamless Experiences",
    description:
      "Thoughtful design removes friction so paying and getting paid feels effortless.",
  },
  {
    icon: MessagesSquare,
    title: "Transparent Communication",
    description:
      "Clear, honest conversations — about what we offer and how it works.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Solutions",
    description:
      "Built to grow with you, from your first transaction to much larger volumes.",
  },
  {
    icon: Headphones,
    title: "Customer-Centric Support",
    description:
      "Real, responsive support focused on helping your business move forward.",
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your business and payment requirements.",
  },
  {
    number: "02",
    title: "Connect",
    description: "Explore suitable payment technology and integration options.",
  },
  {
    number: "03",
    title: "Transact",
    description: "Experience streamlined digital payment workflows.",
  },
  {
    number: "04",
    title: "Analyse",
    description: "Review payment activity through structured reporting and analytics.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What is ClearRupee?",
    answer:
      "ClearRupee is a financial technology brand focused on modernising digital financial experiences. We work to make financial technology more accessible through thoughtful solutions, modern digital experiences and a business-first approach.",
  },
  {
    question: "What financial technology solutions does ClearRupee offer?",
    answer:
      "ClearRupee focuses on digital payment experiences — including online payment solutions, digital payment collection, payment links, QR-based payments and payment management. Please contact us to confirm the specific solutions available for your business.",
  },
  {
    question: "How can businesses contact ClearRupee?",
    answer:
      "You can reach us by phone at +91 96851 56584 or by email at clearrupee@gmail.com. You can also use the enquiry form on our Contact page and our team will get back to you.",
  },
  {
    question: "How do payment solutions work?",
    answer:
      "In most cases, a business connects to a suitable payment experience, shares a payment request with a customer (such as a link or QR), the customer completes the payment, and the business can then track the transaction status and activity in one place.",
  },
  {
    question: "How can I discuss a business requirement?",
    answer:
      "Share a few details through our Contact page — your business, what you are trying to achieve and how to reach you — and we will follow up to understand your requirement and discuss suitable options.",
  },
  {
    question: "Where can I find company information?",
    answer:
      "Our official business details, including our registered address and contact information, are available on the Contact page and in the website footer.",
  },
];

export type EcosystemItem = { icon: LucideIcon; label: string };

export const ecosystem: EcosystemItem[] = [
  { icon: Smartphone, label: "UPI" },
  { icon: Wallet, label: "Debit Cards" },
  { icon: Wallet, label: "Credit Cards" },
  { icon: Landmark, label: "Net Banking" },
  { icon: Wallet, label: "Digital Wallets" },
  { icon: Building2, label: "Banking Integrations" },
];

/**
 * Testimonials are EDITABLE PLACEHOLDERS only. Do not present these as real
 * customer feedback. Replace each entry with genuine, verified testimonials
 * (with permission) before publishing. Remove this section if none are ready.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonialsPlaceholder: Testimonial[] = [
  {
    quote:
      "This is placeholder testimonial copy. Replace it with a verified quote from a real customer once approved for use.",
    name: "Placeholder Name",
    role: "Business Owner — Sample Placeholder",
    initials: "PN",
  },
  {
    quote:
      "Sample placeholder feedback shown for layout purposes only. Genuine testimonials will appear here once collected with permission.",
    name: "Placeholder Name",
    role: "Finance Lead — Sample Placeholder",
    initials: "PN",
  },
  {
    quote:
      "Editable placeholder text. Add a real, attributable customer experience here before this section goes live.",
    name: "Placeholder Name",
    role: "Operations Manager — Sample Placeholder",
    initials: "PN",
  },
];
