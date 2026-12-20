/**
 * Central site configuration for proof_of_Build.
 * Add your real social profile URLs below — any empty string is automatically hidden in the footer.
 */
export const siteConfig = {
  name: "proof_of_Build",
  url: "https://proofbuild.in",
  contactEmail: "hello@proofbuild.in",
  socials: {
    twitter: "",
    github: "",
    linkedin: "",
  },
} as const;

export const getVisibleSocialLinks = () =>
  (
    [
      { label: "Twitter", href: siteConfig.socials.twitter },
      { label: "GitHub", href: siteConfig.socials.github },
      { label: "LinkedIn", href: siteConfig.socials.linkedin },
    ] as const
  ).filter((item) => item.href.trim().length > 0);
