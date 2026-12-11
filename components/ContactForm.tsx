"use client";

import { useState, type FormEvent } from "react";
import { contact, topics } from "@/lib/data";

const field =
  "w-full rounded-none border-0 border-b border-ink/35 bg-transparent px-0.5 py-2.5 text-[17px] font-light normal-case tracking-normal text-ink outline-none placeholder:text-mute/70";
const label = "grid gap-1.5 text-xs uppercase tracking-[0.22em] text-mute";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("Please add your name, a valid email and a message.");
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Project enquiry: ${topic}`,
    )}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the message ready. Or WhatsApp ${contact.phone}.`);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="fade d4 mx-auto grid max-w-[620px] gap-[18px] text-left">
      <div className="grid gap-[18px] sm:grid-cols-2">
        <label htmlFor="name" className={label}>
          Name
          <input id="name" name="name" autoComplete="name" required className={field} />
        </label>
        <label htmlFor="email" className={label}>
          Email
          <input id="email" name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label htmlFor="topic" className={label}>
        What do you need?
        <select id="topic" name="topic" className={field}>
          {topics.map((t) => (
            <option key={t} className="text-[#111]">
              {t}
            </option>
          ))}
        </select>
      </label>
      <label htmlFor="message" className={label}>
        Message
        <textarea
          id="message"
          name="message"
          required
          placeholder="What are you building, and by when?"
          className={`${field} min-h-[110px] resize-y`}
        />
      </label>
      <button
        type="submit"
        className="mt-2.5 min-h-12 cursor-pointer justify-self-center bg-black px-[34px] text-[13px] font-normal uppercase tracking-[0.28em] text-white hover:bg-[#333]"
      >
        Send enquiry
      </button>
      <p role="status" className="m-0 min-h-[1.6em] text-center text-[15px] text-mute">
        {status}
      </p>
    </form>
  );
}
