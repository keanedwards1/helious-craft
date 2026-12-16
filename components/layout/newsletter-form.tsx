"use client";

import { useState, type SubmitEvent } from "react";
import { isEmail } from "@/lib/quote";

/** DEMO ONLY: addresses are checked but not sent anywhere. Connect a mailing list before launch. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "joined">("idle");

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isEmail(email.trim())) return setStatus("invalid");
    setStatus("joined");
    setEmail("");
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="mt-8 flex max-w-md items-center gap-2 rounded-[3px] border border-white/20 p-1.5 pl-5 focus-within:border-white/50"
        noValidate
      >
        <label htmlFor="newsEmail" className="sr-only">
          Email address
        </label>
        <input
          id="newsEmail"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-white placeholder:text-white/40 focus:outline-none"
        />
        <button className="btn-sm btn-white" type="submit">
          Subscribe
        </button>
      </form>
      <p
        className="mt-3 h-5 text-[13px]"
        style={{ color: status === "joined" ? "#7FDDA9" : "#F0A479" }}
        aria-live="polite"
      >
        {status === "joined" && "You're on the list."}
        {status === "invalid" && "Please enter a valid email."}
      </p>
    </>
  );
}
