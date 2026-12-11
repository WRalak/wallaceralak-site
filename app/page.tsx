import SceneEffects from "@/components/SceneEffects";
import Typed from "@/components/Typed";
import ContactForm from "@/components/ContactForm";
import { contact, experience, live, products, services, sites, taglines, type Row } from "@/lib/data";

const scene = "grid min-h-svh place-items-center px-[max(6vw,18px)] py-24 text-center";
const kick = "m-0 mb-7 text-[13px] uppercase tracking-[0.28em] text-mute";
const bigBase = "m-0 -mr-[0.2em] font-light uppercase leading-[1.08] tracking-[0.2em] text-balance";
const big = `${bigBase} text-[clamp(34px,6.4vw,72px)]`;
const mid = "m-0 text-[clamp(26px,4.2vw,46px)] font-light uppercase leading-[1.1] tracking-[0.16em]";

function RowList({ rows, linkLabel, className = "mt-12" }: { rows: Row[]; linkLabel?: string; className?: string }) {
  return (
    <div className={`mx-auto max-w-[900px] border-t border-line text-left ${className}`}>
      {rows.map((r) => (
        <div
          key={r.name}
          className="grid grid-cols-1 items-baseline gap-x-7 gap-y-1.5 border-b border-line py-[18px] md:grid-cols-[minmax(0,15em)_minmax(0,1fr)_auto]"
        >
          <b className="text-[15px] font-normal uppercase tracking-[0.16em]">{r.name}</b>
          <span className="text-base text-mute">{r.text}</span>
          {r.href ? (
            <a href={r.href} className="justify-self-start whitespace-nowrap text-[13px] uppercase tracking-[0.16em] underline underline-offset-4 md:justify-self-auto">
              {linkLabel} ↗
            </a>
          ) : (
            <small className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-mute">{r.meta ?? "Private"}</small>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SceneEffects />

      <main className="relative z-[2]">
        {/* 1 — name */}
        <section id="hello" data-scene data-nav="" className={scene}>
          <div className="w-full max-w-[980px] self-end pb-[2vh]">
            <h1 className={`fade ${bigBase} text-[clamp(36px,7.4vw,84px)]`}>Wallace Ralak</h1>
            <p className="fade d2 mx-auto mt-7 text-[clamp(18px,2.2vw,24px)] text-mute">
              <Typed lines={taglines} />
            </p>
          </div>
        </section>

        {/* 2 — statement */}
        <section data-scene data-nav="" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className="fade m-0 mb-2.5 text-[clamp(18px,2.2vw,22px)] italic text-mute">
              “Software should arrive the way cargo does: checked, on time, and in one piece.”
            </p>
            <p className={`fade d2 ${kick}`}>From cargo and freight to code</p>
            <h2 className={`fade d3 ${big} mt-12`}>
              Plan.
              <br />
              Build.
              <br />
              Ship. Run.
            </h2>
          </div>
        </section>

        {/* 3 — services */}
        <section id="services" data-scene data-nav="services" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className={`fade ${kick}`}>Services</p>
            <h2 className={`fade d2 ${mid}`}>What I build and run</h2>
            <div className="fade d3 mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-x-14 gap-y-11 text-left">
              {services.map((s) => (
                <div key={s.title}>
                  <h3 className="m-0 mb-2.5 text-[15px] font-normal uppercase tracking-[0.24em]">{s.title}</h3>
                  <p className="m-0 mb-2 text-[17px]">{s.text}</p>
                  <small className="block text-sm leading-relaxed text-mute">{s.stack}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — live work */}
        <section id="work" data-scene data-nav="work" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className={`fade ${kick}`}>Live work</p>
            <div className="fade d2 mt-10 grid gap-[30px]">
              {live.map((p) => (
                <div key={p.name}>
                  <a
                    href={p.url}
                    className="-mr-[0.2em] inline-block text-[clamp(28px,4.6vw,52px)] font-light uppercase leading-[1.05] tracking-[0.2em] no-underline hover:opacity-65"
                  >
                    {p.name}
                    <sup className="ml-[0.2em] text-[0.36em] tracking-normal">↗</sup>
                  </a>
                  <p className="mx-auto mb-1 mt-1.5 text-[15px] italic text-mute">{p.role}</p>
                  <p className="mx-auto my-0 max-w-[56ch] text-[17px] text-mute">{p.text}</p>
                  {p.links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap justify-center gap-x-[22px] gap-y-1 text-sm uppercase tracking-[0.14em]">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} className="underline underline-offset-4">
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 — products + other sites */}
        <section data-scene data-nav="work" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className={`fade ${kick}`}>In the workshop</p>
            <h2 className={`fade d2 ${mid}`}>Products I&apos;m building</h2>
            <div className="fade d3">
              <RowList rows={products} linkLabel="Code" />
            </div>
            <p className="fade d4 m-0 mt-[60px] text-[13px] uppercase tracking-[0.28em] text-mute">Also built and deployed</p>
            <div className="fade d4">
              <RowList rows={sites} linkLabel="Visit" className="mt-5" />
            </div>
          </div>
        </section>

        {/* 6 — experience */}
        <section id="experience" data-scene data-nav="experience" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className={`fade ${kick}`}>Experience</p>
            <h2 className={`fade d2 ${mid}`}>Kenya · UK · Estonia · Cameroon</h2>
            <div className="fade d3">
              <RowList rows={experience} />
            </div>
            <p className="fade d4 mt-7 text-base text-mute">
              Computer Information Systems, Kenya Methodist University, Mombasa Campus. Before software: air cargo
              customer care and freight logistics.
            </p>
          </div>
        </section>

        {/* 7 — contact */}
        <section id="contact" data-scene data-nav="contact" className={scene}>
          <div className="w-full max-w-[980px]">
            <p className={`fade ${kick}`}>Contact</p>
            <h2 className={`fade d2 ${bigBase} text-[clamp(30px,5.4vw,60px)]`}>Let&apos;s build it</h2>
            <a
              href={`mailto:${contact.email}`}
              className="fade d3 mb-1.5 mt-2.5 inline-block break-all text-[clamp(22px,4vw,44px)] font-light tracking-[0.06em] no-underline hover:opacity-65"
            >
              {contact.email}
            </a>
            <div className="fade d3 mb-11 mt-[22px] flex flex-wrap justify-center gap-x-[30px] gap-y-2.5 text-sm uppercase tracking-[0.2em]">
              <a href={contact.whatsapp} className="underline underline-offset-[5px]">WhatsApp {contact.phone}</a>
              <a href={contact.linkedin} className="underline underline-offset-[5px]">LinkedIn</a>
              <a href={contact.github} className="underline underline-offset-[5px]">GitHub</a>
              <a href={contact.portfolio} className="underline underline-offset-[5px]">Portfolio</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="relative z-[2] px-4 pb-20 text-center text-[13px] uppercase tracking-[0.16em] text-mute">
        © {new Date().getFullYear()} Wallace Ralak · Mombasa, Kenya
      </footer>
    </>
  );
}
