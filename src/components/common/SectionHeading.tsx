interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false
}: SectionHeadingProps) {
  return (
    <div
      className={`section-heading ${
        centered ? "heading-centered" : ""
      } ${light ? "heading-light" : ""}`}
    >
      <span className="eyebrow">{eyebrow}</span>

      <h2
        className="section-title"
        dangerouslySetInnerHTML={{ __html: title }}
      />

      {description && (
        <p className="section-description">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;