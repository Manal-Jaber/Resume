interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ title, children, className = "" }: SectionProps) {
  return (
    <section className={`flex flex-col gap-8 ${className}`}>
      <h2 className="font-preahvihear text-3xl text-white">{title}</h2>
      {children}
    </section>
  );
}
