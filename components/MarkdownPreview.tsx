"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useProfileStore } from "@/lib/store";
import { generateReadme } from "@/lib/generateReadme";
import { readmeToHtml } from "@/lib/renderPreview";
import { ProfileSchema } from "@/lib/schema";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

function randomHash(): string {
  return Array.from({ length: 7 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join(
    ""
  );
}

export function MarkdownPreview() {
  const profile = useProfileStore((s) => s.profile);
  // Debounce what actually drives the preview — typing itself stays
  // instant (it updates the store directly), but the markdown/HTML
  // rebuild (and the <img> reloads that come with it) only happens once
  // the person pauses, instead of on every keystroke.
  const debouncedProfile = useDebouncedValue(profile, 400);
  const parsed = ProfileSchema.safeParse(debouncedProfile);
  const markdown = useMemo(
    () => generateReadme(parsed.success ? parsed.data : debouncedProfile),
    [debouncedProfile, parsed.success]
  );
  const html = useMemo(() => readmeToHtml(markdown), [markdown]);
  const lines = markdown.split("\n");

  const [tab, setTab] = useState<"rendered" | "source">("rendered");
  const [copied, setCopied] = useState(false);
  const [commit, setCommit] = useState<{ hash: string } | null>(null);
  const [imageStatus, setImageStatus] = useState<"checking" | "ok" | "some-failed" | "none">(
    "none"
  );
  const renderedRef = useRef<HTMLDivElement>(null);

  // After the rendered HTML mounts, watch its <img> tags to see whether the
  // external stat-card services actually loaded — this is the only reliable
  // way to tell "broken" from "working" since they're just remote images.
  useEffect(() => {
    if (tab !== "rendered") return;
    const container = renderedRef.current;
    if (!container) return;
    const imgs = Array.from(container.querySelectorAll("img"));
    if (imgs.length === 0) {
      setImageStatus("none");
      return;
    }
    setImageStatus("checking");
    let failed = 0;
    let settled = 0;
    const check = (ok: boolean) => {
      settled += 1;
      if (!ok) failed += 1;
      if (settled === imgs.length) {
        setImageStatus(failed > 0 ? "some-failed" : "ok");
      }
    };
    imgs.forEach((img) => {
      if (img.complete) {
        check(img.naturalWidth > 0);
        return;
      }
      img.addEventListener("load", () => check(true), { once: true });
      img.addEventListener("error", () => check(false), { once: true });
    });
  }, [tab, html]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCommit = () => {
    setCommit({ hash: randomHash() });
    setTimeout(() => setCommit(null), 2600);
  };

  return (
    <div className="rounded-md border border-border bg-canvas-inset shadow-card overflow-hidden">
      {/* File tab bar */}
      <div className="flex items-center justify-between border-b border-border bg-[#F6F8FA] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-ink">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-subtle">
            <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688a.252.252 0 0 0-.011-.013L10.513 1.573a.252.252 0 0 0-.013-.011Z" />
          </svg>
          README.md
          <span className="text-subtle">· {(markdown.length / 1024).toFixed(1)} KB</span>
          {profile !== debouncedProfile && (
            <span className="text-accent">· updating…</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-ink hover:bg-canvas"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-ink hover:bg-canvas"
          >
            Download
          </button>
          <button
            onClick={handleCommit}
            className="rounded-md border border-add bg-add px-2.5 py-1 text-xs font-medium text-white hover:bg-add/90"
          >
            Commit
          </button>
        </div>
      </div>

      {/* Commit toast */}
      {commit && (
        <div className="flex items-center gap-2 border-b border-add/30 bg-add-bg px-4 py-1.5 font-mono text-xs text-add">
          <span>✓</span>
          <span>1 file changed · README.md</span>
          <span className="text-add/70">{commit.hash}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-border bg-canvas px-2 pt-2">
        {(["rendered", "source"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "rounded-t-md border border-b-0 px-3 py-1.5 font-mono text-xs capitalize transition " +
              (tab === t
                ? "border-border bg-canvas-inset text-ink"
                : "border-transparent text-muted hover:text-ink")
            }
          >
            {t}
          </button>
        ))}
        <div className="ml-auto pb-1.5 pr-1">
          {tab === "rendered" && imageStatus === "checking" && (
            <span className="text-[11px] font-mono text-subtle">loading images…</span>
          )}
          {tab === "rendered" && imageStatus === "ok" && (
            <span className="text-[11px] font-mono text-add">✓ all images loaded</span>
          )}
          {tab === "rendered" && imageStatus === "some-failed" && (
            <span className="text-[11px] font-mono text-del">
              ⚠ some images failed to load
            </span>
          )}
        </div>
      </div>

      {imageStatus === "some-failed" && tab === "rendered" && (
        <div className="border-b border-del/20 bg-del-bg/50 px-4 py-2 text-xs text-del">
          One or more stat-card images didn't load. These come from free public services
          (github-readme-stats, streak-stats, github-profile-trophy) that get rate-limited
          under load — reload in a minute, or open the broken image's URL directly in a new
          tab to see the exact error it returns.
        </div>
      )}

      {/* Rendered view */}
      {tab === "rendered" && (
        <div className="max-h-[70vh] overflow-auto p-5">
          <div
            ref={renderedRef}
            className="text-sm text-ink [&_img]:inline-block [&_img]:max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      )}

      {/* Source / code view */}
      {tab === "source" && (
        <div className="max-h-[70vh] overflow-auto">
          <table className="w-full border-collapse font-mono text-[12.5px] leading-[1.6]">
            <tbody>
              {lines.map((line, i) => (
                <tr key={i} className="hover:bg-canvas/70">
                  <td className="line-number w-10 select-none border-r border-border-muted py-0 align-top">
                    {i + 1}
                  </td>
                  <td className="whitespace-pre-wrap break-all px-3 py-0 align-top text-ink">
                    {line || "\u00A0"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
