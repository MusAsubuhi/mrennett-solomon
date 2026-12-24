"use client";
import { useState } from "react";
import { MAX_QTY, useCart } from "@/lib/cart";
import { lineKey, priceLabel, variant } from "@/lib/catalog";
import { track } from "@/lib/analytics";
import type { Product } from "@/lib/types";
import { buildOrderMessage } from "@/lib/whatsapp";
import { Button } from "./Button";
import { WhatsAppLink } from "./WhatsAppLink";

export function ProductActions({ product, prompt }: { product: Product; prompt: string }) {
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(product.sizeLabel);
  const chosen = variant(product, size);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const message = buildOrderMessage([{ product: chosen, qty }], { prompt });
  const out = product.inStock === false;

  return (
    <div className="space-y-4">
      {product.sizes && product.sizes.length > 1 && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Size</legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <label
                key={s.label}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-violet-700 px-4 font-medium text-violet-700 has-checked:bg-violet-700 has-checked:text-cream-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input type="radio" name="size" className="sr-only" checked={size === s.label} onChange={() => setSize(s.label)} />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <p className="text-lg" aria-live="polite">
        {chosen.sizeLabel} · <span className="font-medium">{priceLabel(chosen)}</span>
      </p>
      <div className="flex items-center gap-3">
        <span id="qty-label" className="text-sm font-medium">
          Quantity
        </span>
        <div role="group" aria-labelledby="qty-label" className="flex items-center">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="size-11 cursor-pointer rounded-sm border border-violet-700 text-lg text-violet-700 hover:bg-violet-100 disabled:opacity-40"
          >
            −
          </button>
          <output aria-live="polite" className="w-10 text-center text-lg">
            {qty}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={qty >= MAX_QTY}
            onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
            className="size-11 cursor-pointer rounded-sm border border-violet-700 text-lg text-violet-700 hover:bg-violet-100 disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {out && <p className="font-medium">Currently out of stock. Ask us on WhatsApp about availability.</p>}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          disabled={out}
          onClick={() => {
            add(lineKey(chosen), qty, `${product.name}, ${product.scentName}`);
            track("add_to_cart", { product: product.id });
            setOpen(true);
          }}
        >
          Add to ritual
        </Button>
        <WhatsAppLink message={message} variant="secondary" source="product">
          Order on WhatsApp
        </WhatsAppLink>
      </div>
    </div>
  );
}
