"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BaseButton } from "@/components/ui/base-button";
import { appSettings } from "@/config/app-settings";
import { ArrowRightIcon } from "@/icons";

export type Story = {
  photo: string;
  title: [string, string];
  text: string;
  audience: "rider" | "driver" | "corporate";
  action?: { label: string; href: string };
};

const audienceLabels: Record<Story["audience"], string> = {
  rider: "Ride",
  driver: "Drive",
  corporate: "Corporate",
};

export const StoreLinks = ({
  app,
}: {
  app: keyof typeof appSettings.downloadLinks;
}) => {
  const links = appSettings.downloadLinks[app];
  return (
    <div className="stores flex items-center gap-3">
      <a href={links.ios} aria-label={links.label + " on the App Store"}>
        <Image
          unoptimized
          src="/journeys/app-store.svg"
          width={180}
          height={60}
          alt="Download on the App Store"
        />
      </a>
      <a href={links.android} aria-label={links.label + " on Google Play"}>
        <Image
          unoptimized
          src="/journeys/google-play.png"
          width={201}
          height={60}
          alt="Get it on Google Play"
        />
      </a>
    </div>
  );
};

export const StepArrows = ({
  label,
  move,
}: {
  label: string;
  move: (delta: number) => void;
}) => (
  <div className="flex gap-3">
    {[-1, 1].map((delta) => (
      <button
        type="button"
        key={delta}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-current hover:bg-white/20 active:scale-95 lg:size-14"
        aria-label={(delta < 0 ? "Previous " : "Next ") + label}
        onClick={() => move(delta)}
      >
        <ArrowRightIcon
          className={delta < 0 ? "size-6 rotate-180" : "size-6"}
        />
      </button>
    ))}
  </div>
);

export const RideStories = ({ stories }: { stories: [Story, ...Story[]] }) => {
  const [index, setIndex] = useState(0);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const section = useRef<HTMLElement>(null);
  const { title, text, audience, photo, action } = stories[index];
  const multiple = stories.length > 1;

  // Trackpad swipes arrive as horizontal wheel events, not pointer events.
  // Move one story per gesture and block the browser's back/forward swipe.
  useEffect(() => {
    const element = section.current;
    if (!element || !multiple) return;
    let travel = 0;
    let locked = false;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        travel = 0;
        locked = false;
      }, 250);
      if (locked) return;
      travel += event.deltaX;
      if (Math.abs(travel) < 60) return;
      locked = true;
      const delta = travel > 0 ? 1 : -1;
      setIndex((i) => (i + delta + stories.length) % stories.length);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(quiet);
      element.removeEventListener("wheel", onWheel);
    };
  }, [multiple, stories.length]);
  const hasMultipleAudiences = stories.some(
    (story) => story.audience !== stories[0].audience,
  );
  return (
    <section
      ref={section}
      className={`campaign relative isolate overflow-hidden bg-slate-950 text-white ${
        multiple ? "select-none [touch-action:pan-y_pinch-zoom]" : ""
      }`}
      aria-label="Ecoride in Malawi"
      data-audience={audience}
      onPointerDown={(event) => {
        swipe.current = null;
        if (
          !multiple ||
          !event.isPrimary ||
          event.button !== 0 ||
          (event.target instanceof Element && event.target.closest("a, button"))
        )
          return;

        event.currentTarget.setPointerCapture(event.pointerId);
        swipe.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        };
      }}
      onLostPointerCapture={() => {
        swipe.current = null;
      }}
      onPointerCancel={() => {
        swipe.current = null;
      }}
      onPointerUp={(event) => {
        const start = swipe.current;
        if (!start || event.pointerId !== start.id) return;
        swipe.current = null;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;

        const delta = dx < 0 ? 1 : -1;
        setIndex((i) => (i + delta + stories.length) % stories.length);
      }}
    >
      {stories.map((story, i) => (
        <Image
          key={story.photo}
          src={"/journeys/" + story.photo + ".webp"}
          alt=""
          fill
          unoptimized
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          className="campaign-image pointer-events-none"
          draggable={false}
          data-active={i === index}
          data-photo={story.photo}
        />
      ))}
      <div className="story-width relative flex h-full flex-col justify-end pb-8 pt-24 md:justify-center md:pb-24">
        <div aria-live="polite" aria-atomic="true">
          <div key={photo} className="story-copy">
            <h1 className="font-extrabold">
              {title[0]}
              <br />
              {title[1]}
              <span className="text-brand-red" aria-hidden="true" />
            </h1>
            <p className="mt-5 max-w-lg text-balance font-medium">{text}</p>
            <div className="mt-7 lg:mt-9">
              {audience === "corporate" ? (
                <a
                  className="inline-flex items-center gap-5 rounded-full bg-white px-6 py-4 font-bold text-slate-950 hover:bg-slate-100"
                  href={
                    "mailto:" +
                    appSettings.supportEmail +
                    "?subject=Ecoride%20Corporate"
                  }
                >
                  Talk to our team <ArrowRightIcon className="size-6" />
                </a>
              ) : (
                <StoreLinks app={audience} />
              )}
            </div>
            {action && (
              <BaseButton
                className="mt-6 gap-5 rounded-full px-6 py-4 font-bold tracking-normal text-base text-slate-950 hover:bg-slate-100 md:px-6 md:py-4 md:text-base lg:mt-8"
                variant="solid-light"
                href={action.href}
              >
                {action.label} <ArrowRightIcon className="size-6" />
              </BaseButton>
            )}
          </div>
        </div>
        {multiple && (
          <div className="story-controls mt-8 flex items-center gap-2 md:absolute md:bottom-10">
            {stories.map((story, i) => (
              <button
                type="button"
                className="group flex h-11 w-11 cursor-pointer items-center justify-center md:w-14"
                aria-label={
                  hasMultipleAudiences
                    ? audienceLabels[story.audience]
                    : story.title.join(" ")
                }
                aria-current={index === i}
                onClick={() => setIndex(i)}
                key={story.photo}
              >
                <span className="h-1 w-8 md:w-full rounded-full bg-white/40 group-hover:bg-white/75 group-aria-[current=true]:bg-white" />
              </button>
            ))}
            <span
              className="pointer-events-none ml-2 text-sm font-bold"
              aria-hidden="true"
            >
              {audienceLabels[audience]}
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
