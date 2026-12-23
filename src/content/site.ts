// Single source for personal details used across the site.
export const site = {
  name: "Anandan Rajendran",
  initials: "AR",
  role: "Data Engineer",
  current: "Junior Data Engineer at Faircode",
  location: "Kochi",
  email: "anandanr780@gmail.com",
  github: "https://github.com/AnandanRajendran",
  linkedin: "https://www.linkedin.com/in/anandanrajendran/",
  resume: "/resume.pdf",
  // Set to true once public/resume.pdf is in place. Shows the links in the hero and contact card.
  showResume: false,
  // Flip to false to anonymise client names (e.g. Sreedhareeyam) everywhere.
  showClientNames: true,
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
] as const;
