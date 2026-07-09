export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-purple-400">
              Kalakar
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              India's trusted platform to discover and book talented
              artists for weddings, corporate events, birthdays,
              concerts, and celebrations.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li>About Us</li>
              <li>Artists</li>
              <li>Contact</li>
              <li>Careers</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Help Center</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Pune, Maharashtra</li>
              <li>📧 hello@kalakar.com</li>
              <li>📞 +91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Kalakar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}