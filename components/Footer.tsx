import Link from "next/link";
import { cities } from "@/lib/cities";
import { CONTACT_EMAIL, LEGAL_NAME, SITE_NAME } from "@/lib/site";

// Add your CIPC registration number here and it will appear in the footer.
const REG_NUMBER = "";

const companyLinks = [
  { name: "Services", href: "/#services" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Our work", href: "/work" },
  { name: "About", href: "/#about" },
  { name: "Book a call", href: "/#book" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold mb-3">{SITE_NAME}</p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Website design, SEO setup and hosting for small and medium-sized
            businesses in South Africa.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold mb-3">Company</p>
          <ul className="space-y-2 text-sm text-gray-400">
            {companyLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-white">
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Cities">
          <p className="font-semibold mb-3">Website design by city</p>
          <ul className="space-y-2 text-sm text-gray-400">
            {Object.entries(cities).map(([slug, city]) => (
              <li key={slug}>
                <Link
                  href={`/web-design/${slug}`}
                  className="hover:text-white"
                >
                  Website design {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10 py-6 px-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {SITE_NAME}. Registered South African
        company, trading as {LEGAL_NAME}
        {REG_NUMBER ? `. Reg. no. ${REG_NUMBER}` : ""}.
      </div>
    </footer>
  );
}
