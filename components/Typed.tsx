"use client";

import { useEffect, useState } from "react";

/** Types, holds, deletes and cycles through a list of lines. */
export default function Typed({ lines }: { lines: string[] }) {
  const [text, setText] = useState(lines[0] ?? "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || lines.length < 2) return;
    let li = 0;
    let ci = lines[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (deleting) {
        ci--;
        setText(lines[li].slice(0, Math.max(ci, 0)));
        if (ci <= 0) {
          deleting = false;
          li = (li + 1) % lines.length;
        }
        timer = setTimeout(step, 28);
      } else {
        ci++;
        setText(lines[li].slice(0, ci));
        if (ci >= lines[li].length) {
          deleting = true;
          timer = setTimeout(step, 2600);
        } else {
          timer = setTimeout(step, 55);
        }
      }
    };
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, [lines]);

  return (
    <>
      <span aria-label={lines[0]}>{text}</span>
      <span aria-hidden className="caret ml-0.5 inline-block font-extralight">
        |
      </span>
    </>
  );
}
