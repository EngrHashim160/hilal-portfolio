"use client";

import { useState } from "react";
import styles from "@/app/portfolio.module.scss";

const fields = [
  { name: "leads", label: "Monthly leads", min: 0, max: 1000000, step: 1 },
  { name: "current", label: "Current conversion rate (%)", min: 0, max: 100, step: "any" },
  { name: "projected", label: "Target conversion rate (%)", min: 0, max: 100, step: "any" },
  { name: "value", label: "Average sale value ($)", min: 0, max: 10000000, step: "any" },
] as const;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  signDisplay: "exceptZero",
});

export function RevenueEstimate() {
  const [values, setValues] = useState({ leads: "100", current: "8", projected: "10", value: "750" });
  const valid = fields.every(({ name, min, max }) => {
    const amount = Number(values[name]);
    return values[name] !== "" && Number.isFinite(amount) && amount >= min && amount <= max &&
      (name !== "leads" || Number.isInteger(amount));
  });
  const change = Number(values.leads) * (Number(values.projected) - Number(values.current)) / 100 *
    Number(values.value);

  return (
    <div className={styles.estimate}>
      <fieldset>
        <legend>Monthly revenue estimator</legend>
        <div className={styles.estimateFields}>
          {fields.map(({ name, label, ...limits }) => (
            <label key={name}>
              {label}
              <input
                type="number"
                inputMode={name === "leads" ? "numeric" : "decimal"}
                value={values[name]}
                onChange={(event) => setValues({ ...values, [name]: event.currentTarget.value })}
                required
                {...limits}
              />
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.estimateResult}>
        <span>Estimated monthly change</span>
        <output aria-live="polite">{valid ? currency.format(change) : "—"}</output>
      </div>
      <p>{valid
        ? "Illustrative scenario, before costs. Calculated from lead volume × change in conversion rate × average sale value."
        : "Enter values in every field. Rates must be between 0 and 100, and leads must be a whole number."}</p>
    </div>
  );
}
