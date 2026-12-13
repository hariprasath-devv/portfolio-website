import { isSanityConfigured } from "@/sanity/env";
import { Studio } from "./studio";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="grid min-h-screen place-items-center p-8">
        <div className="glass max-w-lg rounded-[var(--radius)] p-8">
          <h1 className="mb-4 text-2xl font-semibold">Connect Sanity to use the Studio</h1>
          <p className="text-muted">
            Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> to <code>.env.local</code>, then restart{" "}
            <code>npm run dev</code>. See README.md → “Create a Sanity project”.
          </p>
        </div>
      </main>
    );
  }
  return <Studio />;
}
