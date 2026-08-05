export const siteConfig = {
  name: "IdentityOS",
  tagline: "Academic Vault & Sovereign Digital Identity",
  description:
    "A sovereign personal digital identity platform for cryptographically verified academic, professional, and research credentials.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? process.env.BETTER_AUTH_URL ?? "https://identityos.pro.bd",
  ogImage: "/og-image.png",
  keywords: [
    "IdentityOS",
    "Academic Vault",
    "Digital Identity",
    "Academic Passport",
    "Verified Credentials",
    "Sovereign Identity",
    "Decentralized Identity",
    "Academic Record",
  ],
  links: {
    github: "https://github.com/Moparapairayat/IdentityOS",
  },
} as const;
