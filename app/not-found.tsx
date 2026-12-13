import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grain relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <div
        className="glow bg-accent top-1/4 left-1/2 size-[30rem] -translate-x-1/2"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="label mb-6">Error 404</p>
        <h1 className="text-hero text-gradient">Lost in space.</h1>
        <p className="text-muted mx-auto mt-6 max-w-md text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/">
            <ArrowLeft /> Back home
          </Link>
        </Button>
      </div>
    </main>
  );
}
