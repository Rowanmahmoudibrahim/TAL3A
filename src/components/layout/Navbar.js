import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/budget", label: "Budget" },
  { href: "/outing", label: "Outing" },
  { href: "/alexandria", label: "Alexandria" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-royal-purple/10 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Tal3a" width={512} height={479} className="h-11 w-auto" />
<span className="font-heading text-2xl font-extrabold text-royal-purple">Tal3a</span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-body font-semibold text-dark-plum transition hover:text-royal-purple"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/login"
          className="rounded-button bg-royal-purple px-5 py-2 font-body font-semibold text-cream transition hover:bg-deep-purple"
        >
          Login
        </Link>
      </nav>
    </header>
  );
}