# GitHub Profile README Generator

A small Next.js app that builds a GitHub profile `README.md` interactively: fill in a form, watch it render as live markdown in a GitHub-style file preview, then copy or download it.

**Stack**
- **Next.js 16** (App Router, TypeScript, requires Node.js ≥ 20.9)
- **React 19.2**
- **Tailwind CSS** for styling
- **Zod** for schema validation of the profile data
- **Zustand** for form state management

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it's structured

- `lib/schema.ts` — Zod schemas describing the profile data (name, bio, socials, skills, GitHub-stats options, etc.) plus the `Profile` TypeScript type inferred from it.
- `lib/store.ts` — Zustand store holding the form state and actions (`setField`, `setHighlight`, `setSocial`, `addSkill`, `loadExample`, `validate`, …).
- `lib/generateReadme.ts` — pure function that turns a validated `Profile` into the final markdown string (badges, `github-readme-stats` widgets, skill icons, etc.).
- `components/ProfileForm.tsx` — the input form, broken into sections (About, Highlights, Tech stack, Socials, Stats, Support).
- `components/MarkdownPreview.tsx` — renders the generated markdown in a GitHub-blob-style viewer with line numbers, and lets you copy/download the file or "commit" it (a small visual flourish).

## Notes

- Tech-stack icons come from [skillicons.dev](https://skillicons.dev).
- To use the generated file: download it as `README.md` and put it in a repository named exactly the same as your GitHub username (create that repo if it doesn't exist yet) — GitHub will show it on your profile page automatically.

### Status of the third-party stat widgets

None of these are run by us — they're free community services, and their reliability varies a lot. As of this writing:

| Widget | Service | Status |
|---|---|---|
| Stats card / Top languages | [GitHub Stats Extended](https://github.com/stats-organization/github-stats-extended) (`github-stats-extended.vercel.app`) | Actively maintained. This is the successor to the original `github-readme-stats`, which the maintainer has officially discontinued — the old `github-readme-stats.vercel.app` domain will keep returning errors. |
| Contribution streak | [github-readme-streak-stats](https://github.com/DenverCoder1/github-readme-streak-stats) (`streak-stats.demolab.com`) | Actively maintained, but a free shared instance — occasional flakiness is normal. |
| Trophies | [github-profile-trophy](https://github.com/ryo-ma/github-profile-trophy) (`github-profile-trophy.vercel.app`) | Not discontinued, but the maintainer has posted that rising hosting costs may force a shutdown without sponsorship. Treat this one as the most likely to break next. |
| Profile view counter | [komarev.com/ghpvc](https://github.com/antonkomarev/github-profile-views-counter) | Actively maintained. |

If any of these go down for good, the fix isn't in this app's code — it's swapping the domain in `lib/generateReadme.ts` for whatever the current maintained fork is, same as we just did for the stats card. For something that won't depend on a third party staying online at all, the more durable option is a GitHub Actions workflow that regenerates a static SVG on a schedule and commits it straight to your profile repo.
