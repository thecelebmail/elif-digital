import Link from "next/link";

const locationItems = [
  { name: "Cape Town", href: "/web-design/cape-town" },
  { name: "Johannesburg", href: "/web-design/johannesburg" },
  { name: "Durban", href: "/web-design/durban" },
  { name: "Pretoria", href: "/web-design/pretoria" },
  { name: "Roodepoort", href: "/web-design/roodepoort" },
];

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Our work", href: "/work" },
  { name: "Pricing", href: "/#pricing" },
  { name: "How it works", href: "/#process" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="bg-gradient-to-r from-indigo-600 to-purple-500 px-4 py-2 rounded-lg text-base font-medium hover:opacity-90 transition"
        >
          Elif Digital
        </Link>

        {/* Menu */}
        <div className="hidden md:flex flex-col gap-2">
          <div className="flex items-center gap-6 text-sm text-gray-300">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-400 border-t border-white/10 pt-2">
            {locationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/#book"
          className="bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition"
        >
          Book Call
        </Link>
      </div>
    </nav>
  );
}