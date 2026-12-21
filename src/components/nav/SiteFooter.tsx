import Link from "next/link";

import { contact, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-10 text-sm text-mute md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {site.name}. Designed and built from scratch, with every claim checked against the code it describes.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {contact.profiles.map((p) => (
            <a
              key={p.handle}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-ivory"
            >
              {p.label} · {p.handle}
            </a>
          ))}
          <Link href="/#top" className="link-underline hover:text-ivory">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
