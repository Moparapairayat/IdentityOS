export const siteConfig = {
  name: "IdentityOS",
  tagline: "One Identity. Unlimited Trust.",
  description:
    "A secure personal digital identity platform for verified academic, professional, and research achievements.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com",
  },
} as const;
