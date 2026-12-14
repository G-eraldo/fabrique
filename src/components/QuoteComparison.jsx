"use client";

import { useState } from "react";

const currency = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

function cents(value) {
  const clean = value.replace(/[ \u00a0\u202f]/g, "").replace(",", ".");
  if (!clean) return 0;
  if (!/^\d{1,9}(\.\d{0,2})?$/.test(clean)) return NaN;
  return Math.round(Number(clean) * 100);
}

function Quote({ name }) {
  const [values, setValues] = useState(["", "", ""]);
  const amounts = values.map(cents);
  const [setup, monthly, yearly] = amounts;
  const recurring = monthly * 12 + yearly;
  const valid = amounts.every(Number.isFinite);

  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-xl font-semibold">Devis {name}</legend>
      {["Création (€)", "Frais mensuels (€)", "Frais annuels (€)"].map(
        (label, index) => (
          <div className="field" key={label}>
            <label htmlFor={name + index}>{label}</label>
            <input
              id={name + index}
              inputMode="decimal"
              placeholder="0"
              value={values[index]}
              aria-invalid={!Number.isFinite(amounts[index])}
              onChange={(event) =>
                setValues(values.with(index, event.target.value))
              }
            />
          </div>
        ),
      )}
      <output
        className="block border-t border-current pt-3 tabular-nums"
        aria-label={"Totaux du devis " + name}
      >
        {valid ? (
          <>
            Sur un an · {currency.format((setup + recurring) / 100)}
            <strong className="block">
              Sur trois ans · {currency.format((setup + recurring * 3) / 100)}
            </strong>
          </>
        ) : (
          "Entrez un montant positif avec deux décimales au maximum."
        )}
      </output>
    </fieldset>
  );
}

export default function QuoteComparison() {
  return (
    <div className="mt-6 grid gap-8 sm:grid-cols-2">
      <Quote name="A" />
      <Quote name="B" />
    </div>
  );
}
