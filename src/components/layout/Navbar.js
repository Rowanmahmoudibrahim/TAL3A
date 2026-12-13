import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import LoginButton from "../ui/LoginButton";

const links = [
  { href: "/", label: "Home" },
  { href: "/budget", label: "Budget" },
  { href: "/outing", label: "Outing" },
  { href: "/alexandria", label: "Alexandria" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-royal-purple/10 bg-cream/90 backdrop-blur dark:border-cream/10 dark:bg-dark-plum/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-5">
          <Image
            src="/logo.png"
            alt="Tal3a"
            width={512}
            height={479}
            className="h-11 w-auto"
          />
          <span className="font-heading text-2xl font-extrabold text-royal-purple dark:text-sunny-gold">
            Tal3a
          </span>
        </Link>

        <ul className="hidden items-center gap-15 md:flex">
          {links.map((link, i) => (
            <li
              key={link.href}
              className="animate-nav-wave"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <Link
                href={link.href}
className="font-body text-[17px] font-extrabold text-royal-purple transition hover:text-deep-purple dark:text-cream dark:hover:text-sunny-gold"              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LoginButton />
        </div>
      </nav>
    </header>
  );
}
