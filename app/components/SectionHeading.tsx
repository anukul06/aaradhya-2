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
        <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em] mb-3 block">
          {label}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-gray-500 mt-4 max-w-2xl text-base leading-relaxed mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
