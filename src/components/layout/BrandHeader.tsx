interface BrandHeaderProps {
  title?: string;
}

export default function BrandHeader({
  title = "S-Exchange",
}: BrandHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-[30px] font-semibold tracking-[-0.03em] text-white">
        {title}
      </h1>
    </div>
  );
}
