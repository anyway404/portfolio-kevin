const socialLinks = [
  { href: "#", alt: "GitHub", icon: <span>🐙</span> },
  { href: "#", alt: "LinkedIn", icon: <span>💼</span> },
  { href: "#", alt: "X / Twitter", icon: <span>🐦</span> },
  { href: "#", alt: "Instagram", icon: <span>📸</span> },
];

const Contact = () => {
  return (
    <div className="bg-zinc-900 text-white py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Kontaktieren Sie mich</h2>
        <p className="text-gray-200 mb-8 ">
          Sie finden mich hier:
        </p>

        <div className="flex justify-center gap-6 ">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-gray-500 transition-colors text-3xl"
              aria-label={link.alt}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
