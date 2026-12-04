interface Props {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionHeading = ({
  label,
  title,
  description,
  center = false,
}: Props) => {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
};

export default SectionHeading;