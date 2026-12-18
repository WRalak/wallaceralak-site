import Link from "next/link";

export default function NotFound() {
  return (
    <section data-leg="Lost cargo" data-theme="dark" className="flex min-h-svh flex-col justify-center px-[var(--gutter)]">
      <p className="label text-mute">Error 404 · Shipment not found</p>
      <h1 className="display mt-6 text-[clamp(72px,16vw,260px)]">
        Lost <em>cargo</em>
        <span className="text-signal">.</span>
      </h1>
      <Link href="/" className="label wipe-static mt-10 self-start">
        ← Back to departure
      </Link>
    </section>
  );
}
