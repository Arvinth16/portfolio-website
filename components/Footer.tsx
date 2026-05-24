export default function Footer() {
  return (
    <footer
      className="py-8 border-t"
      style={{
        background: "var(--color-bg)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <span
          className="font-mono text-[0.75rem]"
          style={{ color: "var(--color-t4)" }}
        >
          &copy; 2026 Arvinth Srinivasasekar
        </span>
        <span
          className="font-mono text-[0.75rem] italic"
          style={{ color: "var(--color-t3)" }}
        >
          Built without templates.
        </span>
        <div className="flex gap-5">
          {[
            { label: "Email", href: "mailto:arvinthsrinivas@gmail.com" },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/arvinthsrinivas",
            },
            { label: "GitHub", href: "https://github.com/Arvinth16" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="font-mono text-[0.75rem] transition-colors duration-200 hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-t4)" }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
