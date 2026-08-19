"use client";

import { useProfileStore } from "@/lib/store";
import { FormSection } from "./FormSection";
import { Field, TextInput, TextArea } from "./Fields";
import { DiffToggle } from "./DiffToggle";
import { SkillPicker } from "./SkillPicker";
import { StatsTheme } from "@/lib/schema";

const THEMES: StatsTheme[] = [
  "default",
  "dark",
  "dracula",
  "radical",
  "tokyonight",
  "gruvbox",
  "onedark",
];

export function ProfileForm() {
  const profile = useProfileStore((s) => s.profile);
  const errors = useProfileStore((s) => s.errors);
  const setField = useProfileStore((s) => s.setField);
  const setHighlight = useProfileStore((s) => s.setHighlight);
  const setSocial = useProfileStore((s) => s.setSocial);
  const setStatsOption = useProfileStore((s) => s.setStatsOption);
  const loadExample = useProfileStore((s) => s.loadExample);
  const reset = useProfileStore((s) => s.reset);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-subtle">1 branch · main</p>
          <h1 className="font-mono text-xl font-bold text-ink">Build your profile README</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadExample}
            className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-ink hover:bg-canvas"
          >
            Load example
          </button>
          <button
            onClick={reset}
            className="rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-del hover:bg-del-bg"
          >
            Reset
          </button>
        </div>
      </div>

      <FormSection
        hunk="@@ -0,0 +1,3 @@ about-you.md"
        title="About you"
        description="The header of your profile README."
      >
        <Field label="Name" error={errors["name"]}>
          <TextInput
            value={profile.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Jamie Chen"
          />
        </Field>
        <Field label="Title / tagline" hint="optional" error={errors["title"]}>
          <TextInput
            value={profile.title}
            onChange={(e) => setField("title", e.target.value)}
            placeholder="Full-stack developer · open source maintainer"
          />
        </Field>
        <Field label="Bio" hint="optional" error={errors["bio"]}>
          <TextArea
            value={profile.bio}
            onChange={(e) => setField("bio", e.target.value)}
            placeholder="A sentence or two about what you do and care about."
            rows={3}
          />
        </Field>
      </FormSection>

      <FormSection
        hunk="@@ -0,0 +1,6 @@ highlights.md"
        title="Highlights"
        description="The classic 🔭🌱👯 bullet list. Leave any blank to skip it."
      >
        <Field label="🔭 Currently working on">
          <TextInput
            value={profile.highlights.workingOn}
            onChange={(e) => setHighlight("workingOn", e.target.value)}
            placeholder="A CLI for managing dotfiles"
          />
        </Field>
        <Field label="🌱 Currently learning">
          <TextInput
            value={profile.highlights.learning}
            onChange={(e) => setHighlight("learning", e.target.value)}
            placeholder="Rust"
          />
        </Field>
        <Field label="👯 Looking to collaborate on">
          <TextInput
            value={profile.highlights.collaborate}
            onChange={(e) => setHighlight("collaborate", e.target.value)}
            placeholder="Developer tooling"
          />
        </Field>
        <Field label="🆘 Looking for help with">
          <TextInput
            value={profile.highlights.helpWith}
            onChange={(e) => setHighlight("helpWith", e.target.value)}
            placeholder="CI pipeline flakiness"
          />
        </Field>
        <Field label="💬 Ask me about">
          <TextInput
            value={profile.highlights.askMeAbout}
            onChange={(e) => setHighlight("askMeAbout", e.target.value)}
            placeholder="React, testing, career advice"
          />
        </Field>
        <Field label="⚡ Fun fact">
          <TextInput
            value={profile.highlights.funFact}
            onChange={(e) => setHighlight("funFact", e.target.value)}
            placeholder="I taught myself to code from library books"
          />
        </Field>
      </FormSection>

      <FormSection
        hunk="@@ -0,0 +1,1 @@ stack.md"
        title="Tech stack"
        description="Pick the languages and tools you use — rendered as icons."
      >
        <SkillPicker />
      </FormSection>

      <FormSection
        hunk="@@ -0,0 +1,7 @@ socials.md"
        title="Social links"
        description="Rendered as badges near the top of your README."
      >
        <Field label="GitHub username" error={errors["socials.github"]}>
          <TextInput
            value={profile.socials.github}
            onChange={(e) => setSocial("github", e.target.value)}
            placeholder="octocat"
          />
        </Field>
        <Field label="Twitter / X username">
          <TextInput
            value={profile.socials.twitter}
            onChange={(e) => setSocial("twitter", e.target.value)}
            placeholder="octocat"
          />
        </Field>
        <Field label="LinkedIn username">
          <TextInput
            value={profile.socials.linkedin}
            onChange={(e) => setSocial("linkedin", e.target.value)}
            placeholder="jamie-chen-dev"
          />
        </Field>
        <Field label="Website" error={errors["socials.website"]}>
          <TextInput
            value={profile.socials.website}
            onChange={(e) => setSocial("website", e.target.value)}
            placeholder="https://jamiechen.dev"
          />
        </Field>
        <Field label="Email" error={errors["socials.email"]}>
          <TextInput
            value={profile.socials.email}
            onChange={(e) => setSocial("email", e.target.value)}
            placeholder="jamie@example.com"
          />
        </Field>
        <Field label="Dev.to username">
          <TextInput
            value={profile.socials.devto}
            onChange={(e) => setSocial("devto", e.target.value)}
            placeholder="jamiechen"
          />
        </Field>
        <Field label="YouTube handle">
          <TextInput
            value={profile.socials.youtube}
            onChange={(e) => setSocial("youtube", e.target.value)}
            placeholder="jamiechen"
          />
        </Field>
      </FormSection>

      <FormSection
        hunk="@@ -0,0 +1,5 @@ stats.yml"
        title="GitHub stats"
        description="Live widgets pulled from github-readme-stats. Requires your GitHub username above."
      >
        <DiffToggle
          label="Show stats card"
          checked={profile.stats.showStats}
          onChange={(v) => setStatsOption("showStats", v)}
        />
        <DiffToggle
          label="Show top languages"
          checked={profile.stats.showTopLangs}
          onChange={(v) => setStatsOption("showTopLangs", v)}
        />
        <DiffToggle
          label="Show contribution streak"
          checked={profile.stats.showStreak}
          onChange={(v) => setStatsOption("showStreak", v)}
        />
        <DiffToggle
          label="Show trophies"
          description="Free instance is at risk of shutdown due to hosting costs — see the README"
          checked={profile.stats.showTrophies}
          onChange={(v) => setStatsOption("showTrophies", v)}
        />
        <DiffToggle
          label="Show visitor badge"
          checked={profile.stats.showVisitorBadge}
          onChange={(v) => setStatsOption("showVisitorBadge", v)}
        />
        <Field label="Theme">
          <select
            value={profile.stats.theme}
            onChange={(e) => setStatsOption("theme", e.target.value as StatsTheme)}
            className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          >
            {THEMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </FormSection>

      <FormSection
        hunk="@@ -0,0 +1,1 @@ support.md"
        title="Support link"
        description="Optional. Buy Me a Coffee, GitHub Sponsors, Ko-fi — any URL."
      >
        <Field label="Support URL" hint="optional" error={errors["supportUrl"]}>
          <TextInput
            value={profile.supportUrl}
            onChange={(e) => setField("supportUrl", e.target.value)}
            placeholder="https://buymeacoffee.com/jamiechen"
          />
        </Field>
      </FormSection>
    </div>
  );
}
