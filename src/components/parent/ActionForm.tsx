"use client";

import { useActionState, type ReactNode } from "react";

type Props = {
  action: (error: string, form: FormData) => Promise<string>;
  submit: string;
  children: ReactNode;
};

/** A form whose server action answers with an error message, or moves on. */
export function ActionForm({ action, submit, children }: Props) {
  const [error, run, busy] = useActionState(action, "");
  return (
    <form action={run} className="form">
      {children}
      <p role="alert" className="form-error">
        {error}
      </p>
      <button type="submit" className="button primary" disabled={busy}>
        {submit}
      </button>
    </form>
  );
}
