"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EXPERT_INFO } from "@/config";

export default function LeadForm() {
  const [formData, setFormData] = useState({ name: "", age: "", city: "", concern: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openWhatsApp = () => {
    const text = `Здравствуйте, Шнарай! Хочу записаться на индивидуальную консультацию по уходу за кожей.\n\nМои данные:\n• Имя: ${formData.name}\n• Возраст: ${formData.age} лет\n• Город: ${formData.city}\n• Мой вопрос / проблема кожи: ${formData.concern}`;
    window.open(`${EXPERT_INFO.whatsappLink}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp();
    setSubmitted(true);
  };

  return (
    <section id="lead-form" className="bg-mint py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-12 md:gap-x-8 gap-y-12 border-t border-ink/35 pt-6">
          {/* Left: pitch */}
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            <p className="label text-ink/60 flex items-center gap-2">
              <span className="text-ink">07</span> / Персональный подбор
            </p>
            <h2 className="mt-6 text-[2.4rem] leading-[1] sm:text-6xl tracking-[-0.015em]">
              Расскажите о коже — <span className="accent">остальное</span> подберём вместе
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2 max-w-md">
              Заполните короткую анкету: она откроется сообщением в WhatsApp, и Шнарай предложит пошаговую программу ухода COSDOX под ваши задачи.
            </p>

            <dl className="mt-10 lg:mt-auto pt-6 grid grid-cols-2 gap-6 border-t border-ink/25 text-[14px]">
              <div>
                <dt className="label text-ink/60">Конфиденциально</dt>
                <dd className="mt-1">Данные видит только партнёр</dd>
              </div>
              <div>
                <dt className="label text-ink/60">Ответ в WhatsApp</dt>
                <dd className="mt-1">Обычно в течение 30–60 минут</dd>
              </div>
            </dl>
          </div>

          {/* Right: form */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {submitted ? (
              <div className="bg-paper rounded-[1.75rem] p-8 sm:p-12 space-y-5">
                <span className="cross text-[28px]" aria-hidden />
                <h3 className="text-3xl leading-tight">Заявка сформирована</h3>
                <p className="text-ink-2 leading-relaxed">
                  Мы открыли WhatsApp с вашим сообщением. Если чат не появился, нажмите кнопку ниже.
                </p>
                <button onClick={openWhatsApp} className="btn btn-ink">
                  Открыть WhatsApp ещё раз
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-paper rounded-[1.75rem] p-6 sm:p-10 space-y-8">
                <div>
                  <label htmlFor="name" className="label text-muted">01 — Имя</label>
                  <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} placeholder="Например, Асель" className="field" />
                </div>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="age" className="label text-muted">02 — Возраст</label>
                    <input id="age" name="age" type="number" min="12" max="100" required value={formData.age} onChange={handleChange} placeholder="32" className="field" />
                  </div>
                  <div>
                    <label htmlFor="city" className="label text-muted">03 — Город</label>
                    <input id="city" name="city" type="text" required value={formData.city} onChange={handleChange} placeholder="Алматы" className="field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="concern" className="label text-muted">04 — Что беспокоит в коже</label>
                  <textarea
                    id="concern"
                    name="concern"
                    required
                    rows={3}
                    value={formData.concern}
                    onChange={handleChange}
                    placeholder="Сухость, мелкие морщинки у глаз, хочу базовый липосомальный уход…"
                    className="field resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
                  <p className="text-[12px] leading-snug text-muted max-w-[16rem]">
                    Нажимая кнопку, вы соглашаетесь с{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                      политикой конфиденциальности
                    </Link>
                    .
                  </p>
                  <button type="submit" id="lead-submit-btn" className="btn btn-ink">
                    Отправить в WhatsApp <span aria-hidden>→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
