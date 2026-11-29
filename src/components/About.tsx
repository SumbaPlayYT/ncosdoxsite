import React from "react";
import Image from "next/image";
import { EXPERT_INFO } from "@/config";
import SectionHead from "@/components/SectionHead";
import YouTubeVideoPlayer from "@/components/YouTubeVideoPlayer";

export default function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionHead
          index="01"
          label="Партнёр"
          title={
            <>
              Позвольте представиться — <span className="accent">{EXPERT_INFO.name}</span>
            </>
          }
        />

        <div className="grid grid-cols-12 md:gap-x-8 gap-y-12">
          {/* Photo */}
          <figure className="col-span-12 md:col-span-5 lg:col-span-4">
            <div className="relative aspect-[853/1280] w-full max-w-[460px] bg-paper-2 overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/shnarai_president.webp"
                alt="Шнарай Байболова и президент COSDOX господин Хван Джин Ок"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 420px, 100vw"
              />
            </div>
            <figcaption className="mt-3 max-w-[460px] text-[13px] leading-snug text-muted">
              <span className="label text-ink block mb-1">Прямое сотрудничество</span>
              Шнарай и разработчик формул, президент COSDOX господин Хван Джин Ок
            </figcaption>
          </figure>

          {/* Story */}
          <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col">
            <blockquote className="relative pl-8 sm:pl-10">
              <span className="cross absolute left-0 top-3 text-[22px]" aria-hidden />
              <p className="accent text-[2.2rem] sm:text-[3rem] leading-[1.05] text-ink">
                Осознанный уход раскрывает естественное сияние кожи
              </p>
              <footer className="label text-muted mt-4">Философия бренда</footer>
            </blockquote>

            <div className="mt-12 space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-ink-2 max-w-[62ch]">
              {EXPERT_INFO.bio.map((para, index) => (
                <p key={index} className={index === 0 ? "text-ink text-[19px] sm:text-[21px] leading-snug font-medium tracking-tight" : ""}>
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 border-t border-ink/35">
              <div className="pt-5 pr-4">
                <p className="text-5xl sm:text-6xl font-medium tracking-[-0.015em]">20+</p>
                <p className="label text-muted mt-2">лет медицинского стажа</p>
              </div>
              <div className="pt-5 pl-4 sm:px-4 border-l border-ink/15">
                <p className="text-[15px] font-medium leading-snug">Медицинское образование</p>
                <p className="label text-muted mt-2">База для подбора ухода</p>
              </div>
              <div className="pt-5 col-span-2 sm:col-span-1 sm:pl-4 sm:border-l border-ink/15 mt-6 sm:mt-0 space-y-2">
                <a href={EXPERT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="flex justify-between items-baseline border-b border-ink/15 pb-2 hover:text-clay transition-colors">
                  <span className="text-[15px]">Instagram</span>
                  <span className="label">↗</span>
                </a>
                <a href={EXPERT_INFO.tiktok} target="_blank" rel="noopener noreferrer" className="flex justify-between items-baseline border-b border-ink/15 pb-2 hover:text-clay transition-colors">
                  <span className="text-[15px]">TikTok</span>
                  <span className="label">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interview */}
        <div className="mt-24 sm:mt-32 grid grid-cols-12 md:gap-x-8 gap-y-6">
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <p className="label text-muted">Интервью с Хван Джин Оком</p>
            <h3 className="text-3xl sm:text-4xl leading-[1.05]">
              Большой разговор о здоровье кожи и <span className="accent">нано-космецевтике</span>
            </h3>
            <p className="text-muted leading-relaxed max-w-sm">
              Президент COSDOX рассказывает о философии здорового омоложения и о том, как устроены формулы бренда.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <YouTubeVideoPlayer
              videoId="OKuEhhY_63M"
              startTime={0}
              title="Интервью: Здоровье, омоложение и нано-космецевтика COSDOX"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
