"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dna, Factory, BadgeCheck, Zap } from "@/components/Icons";

export default function Science() {
  const technologies = [
    {
      icon: <Dna className="w-8 h-8 text-emerald-500" />,
      title: "Липосомальный транспорт",
      description: "Активные вещества (пептиды, витамины) упакованы в микросферы - нанолипосомы. Они легко преодолевают липидный барьер кожи и высвобождают питательные элементы на уровне глубоких слоев дермы, существенно повышая биодоступность активных компонентов.",
    },
    {
      icon: <Factory className="w-8 h-8 text-emerald-500" />,
      title: "Завод CNF (Южная Корея)",
      description: "Продукция разрабатывается и производится на одном из самых передовых научно-производственных предприятий Южной Кореи — CNF Factory. Это технологический хаб, создающий косметику для люксовых мировых брендов.",
    },
    {
      icon: <BadgeCheck className="w-8 h-8 text-emerald-500" />,
      title: "Стандарты CGMP & ISO",
      description: "CNF Factory сертифицирован по строжайшим международным протоколам ISO 22716 и CGMP (Current Good Manufacturing Practice). Это гарантирует аптечную стерильность, контроль сырья и стабильность формул.",
    },
  ];

  return (
    <section id="science" className="py-20 sm:py-24 premium-gradient text-white relative overflow-hidden">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      {/* Blurred spots */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#c5a059] font-bold font-sans">
            Научные инновации в уходе
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight">
            Секрет эффективности COSDOX
          </h2>
          <p className="text-sm sm:text-base text-sage-300 font-sans font-light leading-relaxed max-w-xl mx-auto">
            COSDOX внедряет глубокие клеточные технологии нано-доставки активных компонентов.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              className="p-8 rounded-2xl glass-panel-dark border border-white/5 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
            >
              <div className="space-y-6">
                {/* Tech Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/15 transition-all duration-300">
                  {tech.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors duration-200">
                    {tech.title}
                  </h3>
                  <p className="text-sm text-sage-300 leading-relaxed font-sans font-light">
                    {tech.description}
                  </p>
                </div>
              </div>

              {/* Bottom Visual Tag */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-sage-400 font-sans">
                <span className="uppercase tracking-widest text-[#c5a059] font-semibold">Нанотехнология</span>
                <span className="flex items-center gap-1 font-light">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  Активная фаза
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
