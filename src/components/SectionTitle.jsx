export default function SectionTitle({
  eyebrow,
  title,
  accent,
  description,
  center = false,
}) {
  return (
    <div className={`section-title ${center ? "center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}
