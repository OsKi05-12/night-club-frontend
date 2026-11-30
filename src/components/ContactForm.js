"use client";

import { useActionState } from "react";

const fieldClass =
  "border border-zinc-500 bg-transparent p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500";

export default function ContactForm({ sendMessage }) {
  const [state, formAction, isPending] = useActionState(sendMessage, {
    success: false,
    message: "",
  });

  return (
    <form
      action={formAction}
      aria-busy={isPending}
      className="mx-auto flex w-full max-w-md flex-col gap-4"
    >
      <input
        className={fieldClass}
        type="text"
        name="name"
        placeholder="Your name"
        aria-label="Your name"
        autoComplete="name"
        required
      />

      <input
        className={fieldClass}
        type="email"
        name="email"
        placeholder="Your email"
        aria-label="Your email"
        autoComplete="email"
        required
      />

      <textarea
        className={fieldClass}
        name="content"
        placeholder="Your message"
        aria-label="Your message"
        rows={8}
        required
      />

      <button
        type="submit"
        disabled={isPending}
        className="ml-auto border-y border-white px-8 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 disabled:cursor-wait disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send"}
      </button>

      <p
        role="status"
        className={state.success ? "text-green-400" : "text-pink-500"}
      >
        {state.message}
      </p>
    </form>
  );
}
