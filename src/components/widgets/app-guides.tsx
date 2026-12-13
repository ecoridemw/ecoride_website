import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/icons";

type Guide = { screen: string; alt: string; title: string; text: string };
export const AppGuides = ({
  guides,
  href,
  action,
}: {
  guides: Guide[];
  href: string;
  action: string;
}) => (
  <section
    aria-label="App guides"
    className="story-width py-16 text-slate-950 md:py-24"
  >
    <div className="grid gap-10 md:grid-cols-2">
      {guides.map(({ screen, alt, title, text }) => (
        <article key={screen}>
          <div className="flex aspect-video justify-center overflow-hidden rounded-card bg-slate-200 pt-6">
            <Image
              unoptimized
              loading="lazy"
              width={720}
              height={1471}
              alt={alt}
              src={"/journeys/" + screen + ".webp"}
              className="h-auto w-1/2 self-start -rotate-6 shadow-float"
            />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold lg:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{text}</p>
        </article>
      ))}
    </div>
    <Link
      className="mt-10 inline-flex items-center gap-5 rounded-full bg-slate-950 px-6 py-4 font-bold text-white hover:bg-slate-700"
      href={href}
    >
      {action}
      <ArrowRightIcon className="size-5" />
    </Link>
  </section>
);
