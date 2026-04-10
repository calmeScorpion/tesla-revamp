import Link from 'next/link';

const footerLinks = {
  Vehicles: [
    { href: '/cars?category=sedan', label: 'Sedans' },
    { href: '/cars?category=suv', label: 'SUVs' },
    { href: '/cars?category=truck', label: 'Trucks' },
    { href: '/cars?category=roadster', label: 'Roadster' },
  ],
  Company: [
    { href: '#', label: 'About' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Investor Relations' },
  ],
  Support: [
    { href: '#', label: 'Contact Us' },
    { href: '#', label: 'FAQ' },
    { href: '#', label: 'Find Us' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-primary">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-tesla-red">T</span>ESLA
            </span>
            <p className="mt-4 text-sm text-white/40 leading-relaxed">
              Accelerating the world&apos;s transition to sustainable energy.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/40 hover:text-tesla-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Tesla Clone. Built for demonstration purposes.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-white/30 hover:text-white/50 cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="text-xs text-white/30 hover:text-white/50 cursor-pointer transition-colors">
              Terms of Use
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
