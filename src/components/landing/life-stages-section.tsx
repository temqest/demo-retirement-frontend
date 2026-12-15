import { LIFE_STAGE_GUIDES } from "@/lib/synthetic-data";

export function LifeStagesSection() {
  return (
    <section
      id="life-stages"
      className="scroll-mt-20 border-t border-border bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            What matters most changes with every decade
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Good retirement preparation is rarely about doing everything at
            once. It is about focusing on the two or three moves that matter
            most right now.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {LIFE_STAGE_GUIDES.map((item) => (
            <article
              key={item.stage}
              className="border-t-2 border-foreground/15 pt-6"
            >
              <p className="text-sm font-medium text-primary">{item.stage}</p>
              <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-foreground">
                {item.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">
                {item.priorities.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-amber"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
