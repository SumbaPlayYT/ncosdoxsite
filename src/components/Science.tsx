import React from "react";
import SectionHead from "@/components/SectionHead";

const technologies = [
  {
    title: "Липосомальный транспорт",
    description:
      "Активные вещества (пептиды, витамины) упакованы в микросферы — нанолипосомы. Они легко преодолевают липидный барьер кожи и высвобождают питательные элементы на уровне глубоких слоёв дермы, существенно повышая биодоступность активных компонентов.",
  },
  {
    title: "Завод CNF, Южная Корея",
    description:
      "Продукция разрабатывается и производится на одном из самых передовых научно-производственных предприятий Южной Кореи — CNF Factory. Это технологический хаб, создающий косметику для люксовых мировых брендов.",
  },
  {
    title: "Стандарты CGMP и ISO",
    description:
      "CNF Factory сертифицирован по международным протоколам ISO 22716 и CGMP (Current Good Manufacturing Practice). Это гарантирует аптечную стерильность, контроль сырья и стабильность формул.",
  },
];

/** Schematic liposome: a phospholipid bilayer around the active molecules. */
function LiposomeDiagram() {
  const ring = (r: number, n: number, size: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return <circle key={`${r}-${i}`} cx={200 + r * Math.cos(a)} cy={200 + r * Math.sin(a)} r={size} />;
    });
  const actives = [
    [170, 175], [222, 160], [240, 210], [195, 232], [160, 220], [210, 195], [182, 198], [232, 245], [150, 190],
  ];
  return (
    <svg viewBox="0 0 400 400" className="w-full h-auto" role="img" aria-label="Схема липосомы: двойной липидный слой и активные вещества внутри">
      <g fill="none" stroke="currentColor" strokeOpacity="0.25">
        <circle cx="200" cy="200" r="182" strokeDasharray="2 6" />
      </g>
      <g fill="currentColor" fillOpacity="0.9">{ring(150, 56, 5)}</g>
      <g fill="currentColor" fillOpacity="0.5">{ring(132, 50, 4.2)}</g>
      <g fill="var(--color-clay)">
        {actives.map(([x, y], i) => (
          <rect key={i} x={x - 4} y={y - 4} width="8" height="8" transform={`rotate(45 ${x} ${y})`} />
        ))}
      </g>
      <g className="label" fill="currentColor" fillOpacity="0.6" fontSize="11" fontFamily="var(--font-plex-mono)">
        <text x="200" y="18" textAnchor="middle">ЛИПИДНЫЙ БИСЛОЙ</text>
        <text x="200" y="392" textAnchor="middle">АКТИВЫ ВНУТРИ</text>
      </g>
    </svg>
  );
}

export default function Science() {
  return (
    <section id="science" className="bg-ink text-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead
          index="03"
          label="Технология"
          tone="dark"
          title={
            <>
              Секрет эффективности COSDOX — <span className="accent text-clay">нанолипосомы</span>
            </>
          }
          intro="COSDOX внедряет клеточные технологии нано-доставки: активные компоненты доходят туда, где они работают, а не остаются на поверхности."
        />

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-14 items-center">
          <div className="col-span-12 md:col-span-5 lg:col-span-4 text-paper max-w-[380px] mx-auto md:mx-0 w-full">
            <LiposomeDiagram />
          </div>

          <ol className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 border-t border-paper/25">
            {technologies.map((tech, idx) => (
              <li key={tech.title} className="grid grid-cols-12 gap-x-4 py-7 border-b border-paper/25">
                <span className="col-span-2 sm:col-span-1 label text-paper/50 pt-2">{String(idx + 1).padStart(2, "0")}</span>
                <div className="col-span-10 sm:col-span-11 space-y-3">
                  <h3 className="text-2xl sm:text-[28px] leading-tight">{tech.title}</h3>
                  <p className="text-[15px] leading-relaxed text-paper/65 max-w-[60ch]">{tech.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
