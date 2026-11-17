"use client";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {label && (
        <span className="eyebrow text-accent mb-3 block">
          {label}
        </span>
      )}
      <h2 className="section-title text-foreground">
        {title}
      </h2>
      {description && (
        <p className="section-description text-gray-500 mt-4 max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
