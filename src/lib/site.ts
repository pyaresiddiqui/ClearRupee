/**
 * Official ClearRupee business information.
 * These details are authoritative — do not modify (especially the GSTIN).
 */
export const company = {
  name: "ClearRupee",
  tagline: "Digital Financial Services",
  proprietor: "Poshan Prasad Kewat",
  phone: "9685156584",
  phoneDisplay: "+91 96851 56584",
  phoneHref: "tel:+919685156584",
  email: "clearrupee@gmail.com",
  emailHref: "mailto:clearrupee@gmail.com",
  gstin: "09HGGPK0070R1ZT",
  address: {
    lines: [
      "Cabin No: C016",
      "B-128, First Floor",
      "Sector-2, Gautam Buddha Nagar",
      "Uttar Pradesh – 201301",
      "India",
    ],
    full:
      "Cabin No: C016, B-128, First Floor, Sector-2, Gautam Buddha Nagar, Uttar Pradesh – 201301, India.",
  },
  copyrightYear: 2026,
} as const;

export const siteMeta = {
  title: "ClearRupee — Digital Financial Services",
  description:
    "ClearRupee is a financial technology brand focused on modernising digital financial experiences — smarter payment technology designed to simplify payments, connect businesses and support the digital economy.",
  url: "https://www.clearrupee.com",
  keywords: [
    "ClearRupee",
    "digital financial services",
    "fintech",
    "digital payments",
    "payment solutions",
    "payment gateway",
    "UPI payments",
    "merchant payments",
    "payment analytics",
  ],
} as const;

/**
 * Web3Forms access key — set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local.
 * Get a free key (tied to clearrupee@gmail.com) at https://web3forms.com.
 * While unset, the contact form reports an honest configuration error
 * instead of ever showing a false success message.
 */
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
