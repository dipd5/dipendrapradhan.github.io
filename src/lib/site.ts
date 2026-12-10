import { withBase } from "@lib/path";

/** Site-wide settings. Edit here to change name, bio, email or tabs. */
export const site = {
  name: "Dipendra Pradhan",
  bio: "Visuals, stories, and observations.",
  description: "Dipendra Pradhan — visuals, stories, and observations.",
  email: "dipendrapradhan2026@gmail.com",
  url: "https://dipendrapradhan.space"
};

/** The three tabs. Visuals lives at the site root. */
export const tabs = [
  { href: withBase("/"), label: "Visuals" },
  { href: withBase("/stories/"), label: "Stories" },
  { href: withBase("/about/"), label: "About" }
];
