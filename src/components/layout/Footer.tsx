
import Link from "next/link";
const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Cryptocurrency", href: "/crypto" },
  { label: "Weather", href: "/weather" },
  { label: "Currency Exchange", href: "/currency" },
];

export default function Footer() {
  return (
    <footer className="border-t relative border-blue-400/10 bg-[#061329] text-white overflow-hidden">

      <div className="pointer-events-none w-64 h-64 rounded-full bg-blue-700/20 absolute  -left-20 -top-32 blur-3xl"/>
      <div className="pointer-events-none w-64 h-64 rounded-full bg-cyan-700/30 absolute -right-40 -bottom-40 blur-3xl "/>

      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="animate-pulse">
                  ●
              </span>

              <span className="text-xl font-bold tracking-tight">
                Live<span className="text-cyan-400">Data</span>Hub
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Your destination for exploring cryptocurrency markets,
              weather information and global currency exchange rates
              in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Explore the project source code and follow its development.
            </p>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-blue-400/10 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Live Data Hub. All rights reserved.
          </p>

          <p className="text-xs text-slate-400">
            Built with Next.js, React and TypeScript.
          </p>

        </div>

      </div>
    </footer>
  );
}
