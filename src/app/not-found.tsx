import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x flex min-h-[80dvh] flex-col justify-center pt-[var(--nav-h)]">
      <p className="eyebrow">
        <span className="text-lime">404</span>: fatal: not a known path
      </p>
      <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.8rem,8vw,7rem)] font-[400] leading-[0.95] tracking-[-0.035em]">
        This page was never <span className="italic text-lime">committed.</span>
      </h1>
      <p className="mt-8 max-w-[32rem] text-lg text-ivory-2">
        The link may be old or mistyped. Everything that does exist is one click away.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ivory">
          Back to the start
        </Link>
        <Link href="/#work" className="rounded-full border border-line-strong px-6 py-3.5 text-sm transition-colors hover:border-ivory">
          See the projects
        </Link>
      </div>
    </main>
  );
}
