"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { EXPERT_INFO, formatPrice } from "@/config";
import { localePath, priceFrom, type Lang } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { t } from "@/i18n/ui";

const key = "cosdox.cart.v1";
const maxQuantity = 99;
let fallback: string | undefined;

function snapshot() {
  if (fallback !== undefined) return fallback;
  try {
    return localStorage.getItem(key) ?? "{}";
  } catch {
    return "{}";
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}

function quantities(raw: string): Record<string, number> {
  try {
    const data = JSON.parse(raw);
    const valid: Record<string, number> = {};
    for (const [id, n] of Object.entries(data)) {
      if (typeof n === "number" && Number.isInteger(n) && n > 0 && n <= maxQuantity) valid[id] = n;
    }
    return valid;
  } catch {
    return {};
  }
}

function change(id: string, delta: number | "remove") {
  const cart = quantities(snapshot());
  const next = delta === "remove" ? 0 : (cart[id] ?? 0) + delta;
  if (next > 0) cart[id] = Math.min(next, maxQuantity);
  else delete cart[id];
  const raw = JSON.stringify(cart);
  try {
    localStorage.setItem(key, raw);
    fallback = undefined;
  } catch {
    fallback = raw;
  }
  window.dispatchEvent(new Event(key));
}

export function AddToCart({ id, lang, name, primary = false }: {
  id: string; lang: Lang; name: string; primary?: boolean;
}) {
  const label = t(lang).cart.add;
  return (
    <button
      type="button"
      aria-label={`${label} — ${name}`}
      className={primary ? "btn btn-ink" : "btn btn-line mx-3 mb-3 sm:mx-4 sm:mb-4 !px-1 !py-3 !text-[13px]"}
      onClick={() => {
        change(id, 1);
        document.querySelector<HTMLDialogElement>("#cart")?.showModal();
      }}
    >
      <ShoppingBag size={16} aria-hidden /> {label}
    </button>
  );
}

export default function Cart({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ui = t(lang).cart;
  const raw = useSyncExternalStore(subscribe, snapshot, () => "{}");
  const cart = quantities(raw);
  const items = getContent(lang).products.filter(p => cart[p.id]);
  const count = items.reduce((sum, p) => sum + cart[p.id], 0);
  const total = items.reduce((sum, p) => sum + cart[p.id] * p.price, 0);
  const price = (amount: number) => priceFrom(lang, formatPrice(amount));
  const message = [
    ui.message, "",
    ...items.map(p => `${p.name} (${p.volume}) × ${cart[p.id]} — ${price(cart[p.id] * p.price)}`),
    "", `${ui.total}: ${price(total)}`,
  ].join("\n");
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" aria-label={`${ui.title} (${count})`} aria-haspopup="dialog"
        className="relative grid size-10 shrink-0 place-items-center hover:text-clay"
        onClick={() => dialog.current?.showModal()}>
        <ShoppingBag size={22} aria-hidden />
        {count > 0 && (
          <span className="absolute -right-0.5 top-0 rounded-full min-w-4 bg-clay-dark px-1 text-[10px] leading-4 text-white font-semibold">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>
      <dialog ref={dialog} id="cart" aria-labelledby="cart-heading"
        className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-md bg-paper text-ink backdrop:bg-ink/45 open:flex open:flex-col"
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-heading" className="text-3xl">{ui.title} <span className="text-lg text-clay-dark">({count})</span></h2>
          <button type="button" onClick={close} aria-label={ui.close} className="p-2 hover:text-clay"><X /></button>
        </div>
        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 p-5">
            <ShoppingBag size={46} strokeWidth={1.2} className="text-clay" />
            <p className="text-xl">{ui.empty}</p>
            <Link href={localePath(lang, "/#catalog")} onClick={close} className="btn btn-ink">{ui.browse} →</Link>
          </div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 divide-y divide-line">
              {items.map(p => (
                <li key={p.id} className="flex gap-3 py-5">
                  <Image src={p.image} alt="" width={80} height={96} className="w-16 sm:w-20 h-24 object-contain bg-white rounded-xl" />
                  <div className="flex-1 min-w-0">
                    <Link href={localePath(lang, `/catalog/${p.id}`)} onClick={close} className="text-sm font-semibold hover:text-clay">{p.name}</Link>
                    <p className="text-xs text-ink-2 mt-1">{p.volume} · {price(p.price)}</p>
                    <div className="mt-3 flex items-center flex-wrap gap-2 justify-between">
                      <div className="flex items-center rounded-full border border-ink/25 text-sm">
                        <button className="p-2.5 disabled:opacity-30" disabled={cart[p.id] === 1} aria-label={`${ui.decrease} — ${p.name}`} onClick={() => change(p.id, -1)}><Minus size={16} /></button>
                        <span className="min-w-5 text-center tabular-nums">{cart[p.id]}</span>
                        <button className="p-2.5 disabled:opacity-30" disabled={cart[p.id] === maxQuantity} aria-label={`${ui.increase} — ${p.name}`} onClick={() => change(p.id, 1)}><Plus size={16} /></button>
                      </div>
                      <button className="p-2 text-ink-2 hover:text-clay" aria-label={`${ui.remove} — ${p.name}`} onClick={() => change(p.id, "remove")}><Trash2 size={18} /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 py-4 bg-card">
              <div className="flex flex-wrap items-baseline justify-between gap-1" aria-live="polite">
                <span className="text-sm">{ui.total}</span>
                <strong className="text-xl tabular-nums">{price(total)}</strong>
              </div>
              <p className="mt-2 mb-4 text-xs text-ink-2">{ui.note}</p>
              <a className="btn btn-ink w-full !px-2" href={`${EXPERT_INFO.whatsappLink}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{t(lang).product.order} ↗</a>
              <button className="mt-2 w-full py-2 text-sm hover:text-clay" onClick={close}>{ui.back}</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
