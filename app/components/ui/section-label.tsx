type SectionLabelProps = {
  label: string;
};

export function SectionLabel({ label }: SectionLabelProps) {
  return (
    <div className="mb-3.5 flex items-center gap-3.5">
      <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-ink-soft">
        {label}
      </span>
      <span className="h-px flex-1 bg-divider" />
    </div>
  );
}
