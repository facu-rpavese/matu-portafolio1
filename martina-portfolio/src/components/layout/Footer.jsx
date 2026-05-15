const SOCIAL_LINKS = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/martina-maciel-bb45a0291?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
  { label: 'WhatsApp',   href: 'https://wa.me/+541165332722'  },
  { label: 'Instagram', href: 'https://instagram.com/macielmrtna'},
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle">
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4 py-8">

        <p className="font-sans text-sm text-text-muted">
          © {year} Martina. All rights reserved.
        </p>

        <ul className="flex items-center gap-6">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-text-muted hover:text-accent transition-colors duration-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </footer>
  );
}