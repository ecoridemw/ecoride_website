import Link from "next/link";
import { AppTour } from "@/components/widgets/app-tour";
import { RideStories } from "@/components/widgets/ride-stories";
import { appSettings } from "@/config/app-settings";
import { companySteps } from "@/config/app-tours";
import { corporateStory } from "@/config/stories";
import { PublicLayout } from "@/layouts/public-layout";

export const CorporatePage = () => (
  <PublicLayout pageKey="corporate" tone="light" overlayHeader>
    <RideStories stories={[corporateStory]} />
    <AppTour
      label={
        <>
          Corporate - in{" "}
          <Link
            href="/ride"
            className="inline-block underline underline-offset-4 hover:text-[var(--signal)]"
          >
            Ecoride Rider
          </Link>
        </>
      }
      steps={companySteps}
      audience="corporate"
    />
    <section className="story-width grid gap-8 py-16 text-slate-950 md:grid-cols-2 lg:py-24">
      <h2 className="story-heading">Bring your team on board</h2>
      <div className="max-w-lg text-lg leading-relaxed">
        <p>
          Tell us where your team travels and who needs to approve rides. We’ll
          help you get started with a company account.
        </p>
        <a
          className="mt-6 inline-block font-bold underline underline-offset-4"
          href={
            "mailto:" + appSettings.supportEmail + "?subject=Company%20account"
          }
        >
          {appSettings.supportEmail}
        </a>
        <p className="mt-8">
          Already a member?{" "}
          <Link className="font-bold underline underline-offset-4" href="/ride">
            Get the rider app
          </Link>
        </p>
      </div>
    </section>
  </PublicLayout>
);
