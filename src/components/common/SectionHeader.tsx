import React from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="mb-8 text-center">
      {eyebrow && <p className="text-sm font-semibold text-primary uppercase">{eyebrow}</p>}
      <h2 className="text-2xl font-bold text headline mt-2">{title}</h2>
      {subtitle && <p className="mt-1 text-lg text-muted">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;

