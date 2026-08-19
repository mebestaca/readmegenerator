import { Profile } from "./schema";

const SOCIAL_BADGES: Record<
  string,
  (value: string) => { label: string; url: string; badge: string } | null
> = {
  twitter: (v) =>
    v
      ? {
          label: "Twitter",
          url: `https://twitter.com/${v}`,
          badge: `https://img.shields.io/badge/Twitter-%231DA1F2.svg?style=for-the-badge&logo=Twitter&logoColor=white`,
        }
      : null,
  linkedin: (v) =>
    v
      ? {
          label: "LinkedIn",
          url: `https://linkedin.com/in/${v}`,
          badge: `https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white`,
        }
      : null,
  website: (v) =>
    v
      ? {
          label: "Website",
          url: v,
          badge: `https://img.shields.io/badge/Website-000000?style=for-the-badge&logo=About.me&logoColor=white`,
        }
      : null,
  email: (v) =>
    v
      ? {
          label: "Email",
          url: `mailto:${v}`,
          badge: `https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white`,
        }
      : null,
  devto: (v) =>
    v
      ? {
          label: "Dev.to",
          url: `https://dev.to/${v}`,
          badge: `https://img.shields.io/badge/dev.to-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white`,
        }
      : null,
  youtube: (v) =>
    v
      ? {
          label: "YouTube",
          url: `https://youtube.com/@${v}`,
          badge: `https://img.shields.io/badge/YouTube-%23FF0000.svg?style=for-the-badge&logo=YouTube&logoColor=white`,
        }
      : null,
  discord: (v) =>
    v
      ? {
          label: "Discord",
          url: `https://discord.com/users/${v}`,
          badge: `https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white`,
        }
      : null,
};

const HIGHLIGHT_LINES: Array<{ key: keyof Profile["highlights"]; emoji: string }> = [
  { key: "workingOn", emoji: "🔭" },
  { key: "learning", emoji: "🌱" },
  { key: "collaborate", emoji: "👯" },
  { key: "helpWith", emoji: "🆘" },
  { key: "askMeAbout", emoji: "💬" },
  { key: "funFact", emoji: "⚡" },
];

const HIGHLIGHT_PREFIX: Record<keyof Profile["highlights"], string> = {
  workingOn: "I'm currently working on",
  learning: "I'm currently learning",
  collaborate: "I'm looking to collaborate on",
  helpWith: "I'm looking for help with",
  askMeAbout: "Ask me about",
  funFact: "Fun fact:",
};

function escapeMd(input: string): string {
  return input.replace(/([_*`[\]])/g, "\\$1");
}

export function generateReadme(profile: Profile): string {
  const lines: string[] = [];
  const push = (line = "") => lines.push(line);

  // Header
  push(`<h1 align="center">Hi 👋, I'm ${escapeMd(profile.name || "Your Name")}</h1>`);
  if (profile.title) {
    push(`<h3 align="center">${escapeMd(profile.title)}</h3>`);
  }
  push();

  // Social badges
  if (profile.socials.github) {
    push(
      `<p align="center"><a href="https://github.com/${profile.socials.github}"><img src="https://komarev.com/ghpvc/?username=${profile.socials.github}&label=Profile%20views&color=0969DA&style=flat" alt="profile views" /></a></p>`
    );
    push();
  }

  const socialEntries = Object.entries(profile.socials).filter(([key]) => key !== "github");
  const badgeLinks = socialEntries
    .map(([key, value]) => SOCIAL_BADGES[key]?.(value as string))
    .filter((b): b is { label: string; url: string; badge: string } => Boolean(b));

  if (badgeLinks.length > 0) {
    push(`<p align="center">`);
    for (const b of badgeLinks) {
      push(`  <a href="${b.url}" target="_blank"><img src="${b.badge}" alt="${b.label}" /></a>`);
    }
    push(`</p>`);
    push();
  }

  // Bio
  if (profile.bio) {
    push(profile.bio);
    push();
  }

  // Highlights
  const activeHighlights = HIGHLIGHT_LINES.filter(({ key }) => profile.highlights[key]);
  if (activeHighlights.length > 0) {
    for (const { key, emoji } of activeHighlights) {
      push(`- ${emoji} ${HIGHLIGHT_PREFIX[key]} **${profile.highlights[key]}**`);
    }
    push();
  }

  // Skills
  if (profile.skills.length > 0) {
    push(`### 🛠️ Languages & Tools`);
    push();
    push(
      `<p align="left"><img src="https://skillicons.dev/icons?i=${profile.skills.join(
        ","
      )}" alt="skills" /></p>`
    );
    push();
  }

  // Stats
  const { stats, socials } = profile;
  const username = socials.github || "your-username";
  const hasStatsSection =
    stats.showStats || stats.showStreak || stats.showTopLangs || stats.showTrophies;

  if (hasStatsSection && socials.github) {
    push(`### 📊 GitHub Stats`);
    push();
    push(`<p align="left">`);
    if (stats.showStats) {
      // anuraghazra/github-readme-stats is officially unmaintained; this is
      // its actively-maintained successor, GitHub Stats Extended, which is a
      // drop-in replacement (same params, different domain).
      push(
        `  <img src="https://github-stats-extended.vercel.app/api?username=${username}&show_icons=true&theme=${stats.theme}&count_private=true&hide_border=true" alt="GitHub stats" height="165" />`
      );
    }
    if (stats.showTopLangs) {
      push(
        `  <img src="https://github-stats-extended.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${stats.theme}&hide_border=true" alt="Top languages" height="165" />`
      );
    }
    push(`</p>`);
    push();
    if (stats.showStreak) {
      push(
        `<p align="left"><img src="https://streak-stats.demolab.com/?user=${username}&theme=${stats.theme}&hide_border=true" alt="GitHub streak" /></p>`
      );
      push();
    }
    if (stats.showTrophies) {
      push(
        `<p align="left"><img src="https://github-profile-trophy.vercel.app/?username=${username}&theme=${stats.theme}&no-frame=true&row=1&column=7" alt="Trophies" /></p>`
      );
      push();
    }
  }

  // Support
  if (profile.supportUrl) {
    push(`### ☕ Support`);
    push();
    push(
      `<a href="${profile.supportUrl}" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="41" width="174" /></a>`
    );
    push();
  }

  // Visitor badge (footer variant, only if not already shown up top)
  if (stats.showVisitorBadge && !socials.github) {
    push(
      `<p align="center"><img src="https://komarev.com/ghpvc/?username=${username}&color=0969DA" alt="profile views" /></p>`
    );
    push();
  }

  push(`---`);
  push(`<p align="center"><i>Generated with a README builder — commit it, don't just admire it.</i></p>`);

  return lines.join("\n");
}
