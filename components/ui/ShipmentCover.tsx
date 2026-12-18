import type { Project } from "@/lib/data";

/** Deterministic barcode bars from a string, so each project's waybill looks different. */
function bars(seed: string, n = 38) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: n }, () => {
    h = (h * 1103515245 + 12345) >>> 0;
    return 1 + (h % 4);
  });
}

/**
 * Generated waybill cover used until real screenshots or videos are added.
 * `variant` alternates ink and paper covers.
 */
export default function ShipmentCover({
  project,
  index,
  variant,
  className = "",
}: {
  project: Project;
  index: number;
  variant: "ink" | "paper";
  className?: string;
}) {
  const ink = variant === "ink";
  const host = project.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div
      className={`cover relative flex h-full w-full flex-col justify-between overflow-hidden p-[clamp(14px,2vw,28px)] ${
        ink ? "bg-[#151515] text-paper" : "bg-paper text-ink"
      } ${className}`}
    >
      <div className="label flex justify-between gap-4">
        <span>AWB 254-{String(index + 1).padStart(3, "0")}-{project.code}</span>
        <span>{project.year}</span>
      </div>

      <div data-parallax className="display pointer-events-none -my-[4%] text-[clamp(110px,19vw,340px)] leading-[0.78] whitespace-nowrap">
        {project.code}
        <span className="text-signal">.</span>
      </div>

      <div className="grid gap-3">
        <div aria-hidden className="flex h-10 items-stretch gap-[3px]">
          {bars(project.slug).map((w, i) => (
            <span key={i} style={{ width: w * 2 }} className={i % 3 === 2 ? "bg-transparent" : ink ? "bg-paper" : "bg-ink"} />
          ))}
        </div>
        <div className="label flex justify-between gap-4">
          <span>MBA → {host}</span>
          <span className="truncate opacity-60">{project.kind}</span>
        </div>
      </div>
      <span aria-hidden className="bg-signal absolute top-0 right-[18%] h-full w-[6px]" />
    </div>
  );
}
