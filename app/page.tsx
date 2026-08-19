import { ProfileForm } from "@/components/ProfileForm";
import { MarkdownPreview } from "@/components/MarkdownPreview";

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <ProfileForm />
        </div>
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="mb-2 font-mono text-xs text-subtle">Preview · updates as you type</p>
          <MarkdownPreview />
        </div>
      </div>
    </main>
  );
}
