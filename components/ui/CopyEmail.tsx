"use client";

import { useEffect, useState } from "react";

/** Big email address: clicking copies it and shows a toast; the mailto link sits beside it. */
export default function CopyEmail({ email }: { email: string }) {
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setToast("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        data-cursor="Copy"
        className="display wipe-static block max-w-full cursor-pointer text-left text-[clamp(30px,6.2vw,96px)] break-all"
        aria-label={`Copy ${email} to clipboard`}
      >
        {email}
      </button>
      <div className="label mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <button type="button" onClick={copy} className="wipe cursor-pointer">
          Copy address
        </button>
        <a href={`mailto:${email}`} className="wipe">
          Open in email app ↗
        </a>
      </div>
      <div
        role="status"
        aria-live="polite"
        className={`label bg-fg text-bg pointer-events-none fixed bottom-16 left-1/2 z-[80] -translate-x-1/2 px-4 py-3 transition-all duration-500 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {toast && <>✓ {toast}</>}
      </div>
    </div>
  );
}
