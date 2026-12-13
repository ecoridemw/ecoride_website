type GuideStep = { title: string; description: string };

export const GuideSteps = ({ steps }: { steps: readonly GuideStep[] }) => (
  <ol className="divide-y divide-slate-950/15 border-y border-slate-950/15">
    {steps.map(({ title, description }, index) => (
      <li key={title} className="flex gap-5 py-6 lg:gap-8 lg:py-8">
        <span
          aria-hidden="true"
          className="text-lg font-bold tabular-nums text-slate-500"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="text-xl font-bold tracking-tight md:text-2xl">
            {title}
          </h3>
          <p className="mt-2 max-w-prose leading-7 text-slate-700">
            {description}
          </p>
        </div>
      </li>
    ))}
  </ol>
);
