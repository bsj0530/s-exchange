interface SectionTitleProps {
  title: string;
  rightSlot?: React.ReactNode;
}

export default function SectionTitle({ title, rightSlot }: SectionTitleProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-white">
        {title}
      </h2>
      {rightSlot}
    </div>
  );
}
