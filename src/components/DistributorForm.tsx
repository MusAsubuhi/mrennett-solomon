"use client";
import { useState } from "react";
import { WhatsAppLink } from "./WhatsAppLink";

const KINDS = ["Retail shop", "Wholesaler", "Supermarket", "Hotel or laundry business", "Distributor"];

export function DistributorForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [town, setTown] = useState("");
  const [kind, setKind] = useState(KINDS[0]);
  const field = "min-h-11 w-full rounded-sm border border-violet-700 bg-white px-3 py-2 text-ink-900";
  const message = [
    "Hello Solo's, please send me partnership information.",
    "",
    `Name: ${name}`,
    `Business: ${business}`,
    `Town: ${town}`,
    `Type: ${kind}`,
  ].join("\n");

  return (
    <div className="space-y-4">
      {(
        [
          ["Your name", "name", name, setName],
          ["Business name", "organization", business, setBusiness],
          ["Town", "address-level2", town, setTown],
        ] as const
      ).map(([label, auto, value, set]) => (
        <label key={label} className="block text-sm font-medium">
          {label}
          <input autoComplete={auto} value={value} onChange={(e) => set(e.target.value)} className={`${field} mt-1`} />
        </label>
      ))}
      <label className="block text-sm font-medium">
        Type of business
        <select value={kind} onChange={(e) => setKind(e.target.value)} className={`${field} mt-1`}>
          {KINDS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <WhatsAppLink message={message} source="distributors">
        Send request on WhatsApp
      </WhatsAppLink>
    </div>
  );
}
