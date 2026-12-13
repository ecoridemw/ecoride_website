import { AppTour } from "@/components/widgets/app-tour";
import { riderSteps } from "@/config/app-tours";
import Image from "next/image";
import Link from "next/link";
import { RideStories } from "@/components/widgets/ride-stories";
import { corporateStory, driverStory } from "@/config/stories";
import { ArrowRightIcon } from "@/icons";
import { PublicLayout } from "@/layouts/public-layout";

export const HomePage = () => (
  <PublicLayout pageKey="home" tone="light" overlayHeader>
    <RideStories
      stories={[
        {
          photo: "passenger",
          audience: "rider",
          title: ["A ride", "simplified"],
          text: "Book a ride, choose how to pay and share your trip with the people you trust.",
        },
        driverStory,
        corporateStory,
      ]}
    />
    <AppTour label="Inside the rider app" steps={riderSteps} />
    <section className="story-width py-16 text-slate-950 lg:py-24">
      <h2 className="story-heading">More with Ecoride</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[
          { href: "/drive", image: "driver", title: "Drive with us" },
          { href: "/corporate", image: "corporate", title: "Travel for work" },
        ].map(({ href, image, title }) => (
          <Link href={href} key={href} className="group">
            <div className="relative aspect-video overflow-hidden rounded-card">
              <Image
                fill
                unoptimized
                src={"/journeys/" + image + ".webp"}
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                alt=""
              />
            </div>
            <h3 className="mt-4 flex items-center justify-between text-2xl font-bold lg:text-4xl">
              {title}
              <ArrowRightIcon className="size-8" />
            </h3>
          </Link>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-6 border-t border-slate-300 pt-6 text-lg font-semibold underline underline-offset-4">
        <Link href="/ride">Ride with Ecoride</Link>
        <Link href="/about">About us</Link>
        <Link href="/about#about-us">Visit our Blantyre office</Link>
      </div>
    </section>
  </PublicLayout>
);
