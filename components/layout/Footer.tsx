import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

const footerLinks = {
  Explore: [
    ["Home", "/"],
    ["Categories", "/#categories"],
    ["Browse Artists", "/artists"],
    ["How It Works", "/#how-it-works"],
  ],
  Customers: [
    ["Book an Artist", "/artists"],
    ["Customer Login", "/sign-in"],
    ["Help & Support", "/"],
    ["Privacy Policy", "/"],
  ],
  Artists: [
    ["Become an Artist", "/artist/profile"],
    ["Artist Dashboard", "/artist/dashboard"],
    ["Bookings", "/artist/bookings"],
    ["Terms & Conditions", "/"],
  ],
};

const socialLinks = [
  { label: "Instagram", Icon: FaInstagram },
  { label: "Facebook", Icon: FaFacebook },
  { label: "YouTube", Icon: FaYoutube },
  { label: "LinkedIn", Icon: FaLinkedin },
];

export default function Footer() {
  return (
    <footer className="bg-[#090b2a] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(3,0.8fr)_1.15fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-indigo-700 text-2xl font-black text-white">
                K
              </span>
              <span>
                <span className="block text-xl font-extrabold">Kalakar.com</span>
                <span className="block text-[11px] text-indigo-200">Find · Book · Celebrate</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-indigo-100/75">
              India’s trusted platform to discover and book brilliant artists for every celebration.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`Kalakar ${label} profile`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-300/30 text-indigo-100 transition hover:border-fuchsia-400 hover:bg-fuchsia-500"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-white">{title}</h3>
              <ul className="mt-5 space-y-3">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-indigo-100/75 transition hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold text-white">Newsletter</h3>
            <p className="mt-5 text-sm leading-6 text-indigo-100/75">
              Get inspiration, artist highlights, and booking tips in your inbox.
            </p>
            <div className="mt-4 flex overflow-hidden rounded-lg bg-white p-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button type="button" className="rounded-md bg-gradient-to-r from-violet-700 to-fuchsia-600 px-3 py-2 text-xs font-bold text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-indigo-300/15 pt-6 text-xs text-indigo-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kalakar.com. All rights reserved.</p>
          <p>Secure payments via Razorpay · UPI · Cards</p>
        </div>
      </div>
    </footer>
  );
}
