import Image from "next/image";
import Link from "next/link";
import { MapOffice } from "@/components/widgets/map-office";
import { appSettings } from "@/config/app-settings";
import { ArrowRightIcon } from "@/icons";
import { PublicLayout } from "@/layouts/public-layout";

const sections = [
  {
    id: "how-ecoride-works",
    title: "How Ecoride works",
    text: "Choose your destination, check the fare and mark the exact spot where your driver should meet you.",
    href: "/ride#tour",
    action: "See how to book",
  },
  {
    id: "partners",
    title: "Drive with us",
    text: "Start your application in Ecoride Driver. Once approved, you can choose when to go online and accept trips.",
    href: "/drive",
    action: "Explore driving",
  },
  {
    id: "corporate-overview",
    title: "Rides for your team",
    text: "Keep work travel in one place. Check company rules before you book and find past trips in Corporate activity.",
    href: "/corporate",
    action: "Explore Corporate",
  },
  {
    id: "blog",
    title: "Before your first ride",
    text: "Open SafetyHub to add someone you trust. For a PIN check at pickup, turn on Ecoride Pass. Check the car and driver details before you get in.",
    href: "/ride",
    action: "Get the rider app",
  },
  {
    id: "explore",
    title: "Need a hand?",
    text: "For help with a trip, open SafetyHub in the rider app and select Contact Support. You can also reach the team by phone or email.",
    href: "mailto:" + appSettings.supportEmail,
    action: "Email support",
  },
];

export const AboutPage = () => (
  <PublicLayout pageKey="about" tone="light">
    <div className="story-width py-12 text-slate-950 lg:py-20">
      <section
        className="section-anchor grid items-center gap-10 md:grid-cols-2"
        id="about-us"
      >
        <div>
          <h1 className="story-heading">
            Made in Malawi<span className="text-brand-red">.</span>
          </h1>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">
            Ecoride connects people who need a lift with local drivers. Our team
            works from Victoria Avenue in Blantyre.
          </p>
          <address className="mt-6 grid gap-3 not-italic">
            <a
              className="font-bold underline underline-offset-4"
              href="https://www.google.com/maps/search/?api=1&query=-15.7877007,35.0042681"
            >
              {appSettings.addressLines.join(", ")}
            </a>
            {appSettings.phoneNumbers.map((phone) => (
              <a
                className="w-fit"
                key={phone}
                href={"tel:" + phone.replaceAll(" ", "")}
              >
                {phone}
              </a>
            ))}
          </address>
        </div>
        <Image
          src="/journeys/booking.webp"
          width={1672}
          height={941}
          alt="A rider checking his phone"
          unoptimized
          loading="eager"
          className="rounded-card"
        />
      </section>
      <div className="my-12">
        {sections.map(({ id, title, text, href, action }) => (
          <section
            key={id}
            id={id}
            className="section-anchor grid gap-4 border-t border-slate-300 py-10 md:grid-cols-2 md:gap-10"
          >
            <h2 className="text-3xl font-bold lg:text-4xl">{title}</h2>
            <div className="max-w-xl text-lg leading-relaxed">
              <p>{text}</p>
              <Link
                className="mt-4 inline-flex items-center gap-4 py-2 font-bold hover:underline"
                href={href}
              >
                {action}
                <ArrowRightIcon className="size-5" />
              </Link>
            </div>
          </section>
        ))}
      </div>
      {process.env.NEXT_PUBLIC_MAP_API_KEY && (
        <MapOffice style={{ width: "100%" }} />
      )}
    </div>
  </PublicLayout>
);
