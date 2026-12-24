import type { ComponentProps } from "react";

export function Field({ label, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="field">
      {label}
      <input required {...input} />
    </label>
  );
}

export const PinField = ({ label, name }: { label: string; name: string }) => (
  <Field
    label={label}
    name={name}
    type="password"
    inputMode="numeric"
    pattern="\d{4}"
    maxLength={4}
    autoComplete="off"
  />
);
