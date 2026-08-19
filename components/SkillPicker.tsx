"use client";

import { useState } from "react";
import { SKILL_ICON_OPTIONS } from "@/lib/skillIcons";
import { useProfileStore } from "@/lib/store";
import { TextInput } from "./Fields";

export function SkillPicker() {
  const skills = useProfileStore((s) => s.profile.skills);
  const addSkill = useProfileStore((s) => s.addSkill);
  const removeSkill = useProfileStore((s) => s.removeSkill);
  const [query, setQuery] = useState("");

  const filtered = SKILL_ICON_OPTIONS.filter((s) => s.includes(query.trim().toLowerCase()));

  return (
    <div>
      {skills.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => removeSkill(skill)}
              className="group flex items-center gap-1.5 rounded-full border border-add/30 bg-add-bg/60 py-1 pl-1 pr-2.5 text-xs font-mono text-ink hover:bg-del-bg/60 hover:border-del/30"
              title="Click to remove"
            >
              <img
                src={`https://skillicons.dev/icons?i=${skill}`}
                alt=""
                className="h-4 w-4 rounded-sm"
              />
              {skill}
              <span className="text-subtle group-hover:text-del">×</span>
            </button>
          ))}
        </div>
      )}

      <TextInput
        placeholder="Filter tech stack (e.g. react, go, docker)…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="mt-3 grid max-h-56 grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-6">
        {filtered.map((skill) => {
          const active = skills.includes(skill);
          return (
            <button
              key={skill}
              type="button"
              onClick={() => (active ? removeSkill(skill) : addSkill(skill))}
              className={
                "flex flex-col items-center gap-1 rounded-md border px-1.5 py-2 text-[10px] font-mono transition " +
                (active
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border-muted bg-white text-muted hover:border-accent/40")
              }
            >
              <img
                src={`https://skillicons.dev/icons?i=${skill}`}
                alt=""
                className="h-6 w-6 rounded-sm"
                loading="lazy"
              />
              {skill}
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="col-span-full py-2 text-center text-xs text-subtle">No matches.</p>
        )}
      </div>
    </div>
  );
}
