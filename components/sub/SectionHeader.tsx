import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
}

const SectionHeader = ({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) => {
  return (
    <div className={`mx-auto flex max-w-3xl flex-col items-center px-4 text-center ${className}`}>
      {eyebrow && (
        <span className="mb-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
          {eyebrow}
        </span>
      )}
      <h2 className="text-[34px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 md:text-[42px]">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
