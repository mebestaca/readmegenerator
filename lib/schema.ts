import { z } from "zod";

/**
 * A single "highlight" line — the classic 🔭 currently-working-on style bullets
 * that appear on GitHub profile READMEs.
 */
export const HighlightKeySchema = z.enum([
  "workingOn",
  "learning",
  "collaborate",
  "helpWith",
  "askMeAbout",
  "funFact",
]);
export type HighlightKey = z.infer<typeof HighlightKeySchema>;

export const HighlightsSchema = z.object({
  workingOn: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
  learning: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
  collaborate: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
  helpWith: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
  askMeAbout: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
  funFact: z.string().trim().max(160, "Keep it under 160 characters").optional().default(""),
});
export type Highlights = z.infer<typeof HighlightsSchema>;

export const SocialsSchema = z.object({
  github: z.string().trim().max(39).optional().default(""),
  twitter: z.string().trim().max(15).optional().default(""),
  linkedin: z.string().trim().max(100).optional().default(""),
  website: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || /^https?:\/\/.+/.test(v), {
      message: "Website must start with http:// or https://",
    }),
  email: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || z.string().email().safeParse(v).success, {
      message: "Enter a valid email address",
    }),
  devto: z.string().trim().max(50).optional().default(""),
  youtube: z.string().trim().max(50).optional().default(""),
  discord: z.string().trim().max(50).optional().default(""),
});
export type Socials = z.infer<typeof SocialsSchema>;

export const StatsThemeSchema = z.enum([
  "default",
  "dark",
  "dracula",
  "radical",
  "tokyonight",
  "gruvbox",
  "onedark",
]);
export type StatsTheme = z.infer<typeof StatsThemeSchema>;

export const StatsOptionsSchema = z.object({
  showStats: z.boolean().default(true),
  showStreak: z.boolean().default(true),
  showTopLangs: z.boolean().default(true),
  showTrophies: z.boolean().default(false),
  showVisitorBadge: z.boolean().default(false),
  theme: StatsThemeSchema.default("default"),
});
export type StatsOptions = z.infer<typeof StatsOptionsSchema>;

export const ProfileSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80, "Keep it under 80 characters"),
  title: z.string().trim().max(120, "Keep it under 120 characters").optional().default(""),
  bio: z.string().trim().max(500, "Keep it under 500 characters").optional().default(""),
  skills: z.array(z.string()).max(40, "That's a lot of skills — trim to 40 or fewer"),
  highlights: HighlightsSchema,
  socials: SocialsSchema,
  stats: StatsOptionsSchema,
  supportUrl: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || /^https?:\/\/.+/.test(v), {
      message: "Support link must start with http:// or https://",
    }),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const EMPTY_PROFILE: Profile = {
  name: "",
  title: "",
  bio: "",
  skills: [],
  highlights: {
    workingOn: "",
    learning: "",
    collaborate: "",
    helpWith: "",
    askMeAbout: "",
    funFact: "",
  },
  socials: {
    github: "",
    twitter: "",
    linkedin: "",
    website: "",
    email: "",
    devto: "",
    youtube: "",
    discord: "",
  },
  stats: {
    showStats: true,
    showStreak: true,
    showTopLangs: true,
    showTrophies: false,
    showVisitorBadge: false,
    theme: "default",
  },
  supportUrl: "",
};

export const EXAMPLE_PROFILE: Profile = {
  name: "Alex Rivera",
  title: "Backend engineer · distributed systems · coffee-driven development",
  bio: "I build APIs that stay up at 3am and write tests so I can sleep through it. Currently deep in Go and Kubernetes.",
  skills: ["go", "typescript", "postgres", "kubernetes", "docker", "redis", "aws", "react"],
  highlights: {
    workingOn: "A self-hosted job queue written in Go",
    learning: "Formal verification with TLA+",
    collaborate: "Open source observability tooling",
    helpWith: "Postgres performance tuning",
    askMeAbout: "Distributed systems, on-call horror stories",
    funFact: "I've never lost a game of production Jenga",
  },
  socials: {
    github: "alexrivera",
    twitter: "alexrivera",
    linkedin: "alex-rivera-dev",
    website: "https://alexrivera.dev",
    email: "alex@alexrivera.dev",
    devto: "",
    youtube: "",
    discord: "",
  },
  stats: {
    showStats: true,
    showStreak: true,
    showTopLangs: true,
    showTrophies: true,
    showVisitorBadge: true,
    theme: "tokyonight",
  },
  supportUrl: "https://buymeacoffee.com/alexrivera",
};
