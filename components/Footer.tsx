import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-slate-500">
            © {year} REPLACE_SITE_TITLE. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="text-sm text-slate-500 hover:text-slate-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-slate-500 hover:text-slate-900">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-sm text-slate-500 hover:text-slate-900">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
