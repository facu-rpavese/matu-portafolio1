/**
 * SectionLabel
 * The small uppercase gold label shown above every section title.
 * Keeps styling consistent across all sections.
 *
 * Usage: <SectionLabel>About</SectionLabel>
 */
export default function SectionLabel({ children, className = '' }) {
  return (
    <p className={`section-label ${className}`}>
      {children}
    </p>
  );
}