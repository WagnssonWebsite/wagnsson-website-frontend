const facts = [
  { value: "1969", label: "Sweden’s first adviser for professional athletes" },
  { value: "7", label: "areas – from football to entertainment" },
  { value: "2", label: "offices – Stockholm and Lund" },
];

export default function GlanceBanner() {
  return (
    <section
      aria-label="At a glance"
      className="w-full bg-[#121212] px-6 py-10 text-[#eeedeb] sm:px-10 lg:px-14 lg:py-12"
    >
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
        {facts.map((fact) => (
          <li key={fact.label}>
            <p className="text-5xl font-bold leading-none tracking-tight lg:text-6xl">
              {fact.value}
            </p>

            <p className="mt-3 text-sm opacity-80">{fact.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
