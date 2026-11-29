"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { 
  Sparkles, 
  MapPin, 
  UserCheck, 
  Factory, 
  Award,
  ArrowRight
} from "@/components/Icons";
import { EXPERT_INFO, SITE_URL } from "@/config";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden cream-gradient"
    >
      {/* Premium Ambient Background Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-gold-400/8 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <motion.div
            className="lg:col-span-7 space-y-8 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-gold-500/30 text-sage-800 text-[11px] font-semibold uppercase tracking-[0.18em] font-sans shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span>Официальный партнёр COSDOX в Казахстане</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-5">
              <h1 className="text-[2.5rem] sm:text-[3.4rem] lg:text-[3.6rem] font-serif font-bold text-sage-950 leading-[1.05]">
                Корейская нанокосметика{" "}
                <span className="italic font-medium text-emerald-500">COSDOX</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-sage-800/80 leading-relaxed font-sans">
                Липосомальный уход из Южной Кореи с персональным подбором в Алматы и по всему Казахстану. Шнарай Байболова поможет собрать схему именно под вашу кожу и будет сопровождать на каждом этапе.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <a
                href="#lead-form"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 text-white text-sm font-semibold tracking-wide shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-colors"
              >
                Подобрать уход
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-sage-300 bg-white/60 text-sage-950 text-sm font-semibold tracking-wide hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              >
                Смотреть каталог
              </a>
            </motion.div>

            {/* Brand facts */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-sage-200/70 bg-sage-200/70 shadow-sm"
            >
              <div className="bg-white/80 backdrop-blur-sm p-5 space-y-2">
                <MapPin className="w-5 h-5 text-gold-500" />
                <h3 className="text-[15px] font-serif font-bold text-sage-950">COSDOX в Казахстане</h3>
                <p className="text-[13px] text-sage-800/75 leading-relaxed font-sans">
                  Компания зарегистрирована как <strong className="font-semibold text-sage-950">{EXPERT_INFO.companyName}</strong>.
                </p>
                <p className="text-[12px] text-sage-800/75 leading-relaxed font-sans">
                  <strong className="font-semibold text-sage-950">Юридический адрес регистрации:</strong> {EXPERT_INFO.legalAddress}.
                </p>
                <p className="text-[12px] text-sage-800/75 leading-relaxed font-sans">
                  <strong className="font-semibold text-sage-950">Офис партнёра.</strong> Адрес: {EXPERT_INFO.officeAddress} (<a href={SITE_URL} className="text-emerald-700 underline hover:text-emerald-500 transition-colors">cosdox.com.kz</a>). Партнёр в Казахстане — <strong className="font-semibold text-sage-950">{EXPERT_INFO.name}</strong>.
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-5 space-y-2">
                <Factory className="w-5 h-5 text-gold-500" />
                <h3 className="text-[15px] font-serif font-bold text-sage-950">Штаб-квартира в Сеуле</h3>
                <p className="text-[13px] text-sage-800/75 leading-relaxed font-sans">
                  Головной офис: 서울특별시 동작구 남부순환로 2053 (사당동), 1–2 этаж, Республика Корея.
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-5 space-y-2">
                <UserCheck className="w-5 h-5 text-gold-500" />
                <h3 className="text-[15px] font-serif font-bold text-sage-950">Hwang Jin Ok</h3>
                <p className="text-[13px] text-sage-800/75 leading-relaxed font-sans">
                  Генеральный директор COSDOX и руководитель представительства. Делает ставку на качество, научный подход и осознанный уход за кожей.
                </p>
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-x-8 gap-y-3"
            >
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-gold-500 flex-shrink-0" />
                <p className="text-xs text-sage-800 font-sans">
                  <span className="font-semibold uppercase tracking-wider">Категория:</span> функциональная нанокосмецевтика
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-gold-500 flex-shrink-0" />
                <p className="text-xs text-sage-800 font-sans">
                  <span className="font-semibold uppercase tracking-wider">Технология:</span> липосомальная трансдермальная доставка
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image Right */}
          <div className="lg:col-span-5 relative">
            <motion.div
              className="relative w-full max-w-[420px] lg:max-w-none mx-auto aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-sage-100"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <Image
                src="/images/hero-cosdox.jpg"
                alt="COSDOX корейская косметика"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-w-7xl) 100vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-950/40 via-transparent to-transparent pointer-events-none" />

              {/* Float Glass Badge Bottom Left */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel text-left shadow-lg border border-white/40"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <div className="text-[#c5a059] text-xs font-bold uppercase tracking-wider font-sans">
                  Официальное представительство в РК
                </div>
                <div className="text-sage-950 text-lg font-bold font-serif leading-tight">
                  {EXPERT_INFO.companyName}
                </div>
                <div className="text-sage-800 text-xs font-sans mt-1 leading-snug space-y-0.5">
                  <div>Юр. адрес: {EXPERT_INFO.legalAddress}</div>
                  <div>
                    <span className="font-semibold text-sage-950">Офис партнёра.</span> Адрес: {EXPERT_INFO.officeAddress} (<a href={SITE_URL} className="text-emerald-700 underline hover:text-emerald-500 transition-colors">cosdox.com.kz</a>)
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Float Experience/Brand Indicator Right */}
            <motion.div
              className="absolute -top-6 -right-4 bg-[#c5a059] text-white p-4.5 rounded-2xl shadow-xl hidden sm:flex flex-col items-center justify-center font-sans tracking-wide text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
            >
              <span className="text-2xl font-semibold font-sans">100%</span>
              <span className="text-[10px] uppercase font-semibold tracking-wider leading-none">
                Оригинал
              </span>
              <span className="text-[9px] text-white/90">из Южной Кореи</span>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
