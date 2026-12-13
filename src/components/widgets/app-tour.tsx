"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TourStep } from "@/config/app-tours";
import { StepArrows } from "@/components/widgets/ride-stories";
import { ArrowRightIcon } from "@/icons";

type AppTourProps = {
  label: string;
  steps: TourStep[];
  audience?: "rider" | "driver" | "corporate";
};

export const AppTour = ({ label, steps, audience = "rider" }: AppTourProps) => {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = stage.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.revealed = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const move = (delta: number) =>
    setActive((current) => (current + delta + steps.length) % steps.length);
  const step = steps[active];
  const next = (active + 1) % steps.length;
  return (
    <section
      className="product-tour section-anchor"
      id="tour"
      aria-label={label}
      data-audience={audience}
    >
      <div className="story-width">
        <div className="flex items-center justify-between border-b border-white/25 py-5 lg:py-8">
          <h2 className="text-xl font-bold md:text-3xl">{label}</h2>
          <div className="tour-actions">
            <StepArrows label="step" move={move} />
          </div>
        </div>
        <div className="grid items-center gap-6 py-8 md:grid-cols-2 lg:py-14">
          <div aria-live="polite" aria-atomic="true">
            <div key={step.screen} className="story-copy">
              <span className="font-bold tabular-nums text-[var(--signal)]">
                0{active + 1} &nbsp; / &nbsp; 0{steps.length}
              </span>
              <h3 className="story-heading mt-3 text-[var(--signal)]">
                {step.heading}
              </h3>
              <p className="mt-5">{step.copy}</p>
            </div>
            <button
              type="button"
              className="tour-actions mt-6 inline-flex min-h-12 cursor-pointer items-center gap-4 rounded-full bg-[var(--signal)] px-6 font-bold text-slate-950 hover:bg-white md:mt-10"
              onClick={() => move(1)}
            >
              {next === 0 ? "Start again" : "Next step"}{" "}
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
          <div className="phone-stage" ref={stage}>
            {steps.map(({ screen, alt, tap }, index) => (
              <div
                key={screen}
                className="phone"
                data-position={
                  index === active
                    ? "current"
                    : index === next
                      ? "next"
                      : "away"
                }
                aria-hidden={index !== active}
              >
                <Image
                  src={"/journeys/" + screen + ".webp"}
                  unoptimized
                  loading="lazy"
                  width={720}
                  height={1471}
                  alt={alt}
                  className="w-full"
                />
                {index === active && tap && (
                  <span
                    aria-hidden="true"
                    className="tap"
                    style={{ left: tap[0] + "%", top: tap[1] + "%" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="tour-actions bg-[var(--signal)] text-slate-950">
        <div className="story-width grid grid-cols-3 gap-1 py-4 md:flex md:justify-between lg:py-6">
          {steps.map(({ label, screen }, index) => (
            <button
              key={screen}
              type="button"
              onClick={() => setActive(index)}
              aria-current={index === active ? "step" : undefined}
              className="group flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 py-1 text-xs font-bold hover:underline md:text-sm lg:flex-row lg:gap-3 lg:text-base"
            >
              <span className="grid size-8 place-items-center rounded-full border text-xs group-aria-[current=step]:bg-slate-950 group-aria-[current=step]:text-white">
                0{index + 1}
              </span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <noscript>
        <ol className="story-width list-decimal space-y-4 pb-10 pl-6">
          {steps.slice(1).map((item) => (
            <li key={item.screen}>{item.copy}</li>
          ))}
        </ol>
      </noscript>
    </section>
  );
};
