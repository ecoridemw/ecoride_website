import Image from "next/image";
import Link from "next/link";
import { BaseButton } from "@/components/ui/base-button";
import { StoreLinks } from "@/components/widgets/ride-stories";
import { appSettings } from "@/config/app-settings";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  EcorideRidesIcon,
  EcorideFinancesIcon,
} from "@/icons";
import { PublicLayout } from "@/layouts/public-layout";

const payoutFlow = [
  {
    Icon: EcorideRidesIcon,
    title: "You finish the ride",
    description:
      "The rider pays in the app. As soon as the ride ends, Ecoride starts processing your payout.",
  },
  {
    Icon: EcorideFinancesIcon,
    title: "Ecoride sends your earnings",
    description:
      "After accounting for fees and adjustments, Ecoride sends your earnings to your default payout method.",
  },
  {
    Icon: CheckCircleIcon,
    title: "Your money arrives",
    description:
      "Check your bank account or mobile money wallet. The exact arrival time depends on your provider.",
  },
];

const methodSteps = [
  "Open Profile in Ecoride Driver and choose Payout Methods.",
  "Add a method and choose mobile money or a bank account.",
  "Enter your details. Check the provider, account name and number.",
  "Set the method as your default for future payouts and save it.",
  "Complete verification in the app. For mobile money, enter the code when prompted. For a bank account, check the verification result.",
];

export const PaymentsInfoPage = () => (
  <PublicLayout pageKey="payments" tone="light" overlayHeader>
    <section className="product-tour" data-audience="driver">
      <div className="story-width grid items-center gap-10 pt-28 md:grid-cols-2 md:pt-36 lg:pt-40">
        <div className="relative z-10 md:pb-16">
          <Link
            href="/drive"
            className="inline-flex min-h-11 items-center gap-3 font-bold text-[var(--signal)] hover:underline"
          >
            <ArrowRightIcon className="size-5 rotate-180" />
            Ecoride Driver
          </Link>
          <div className="story-copy mt-3">
            <h1 className="font-extrabold">
              Driver
              <br />
              payments
              <span className="text-[var(--signal)]" />
            </h1>
            <p className="mt-6">
              Ecoride starts processing your digital payout as soon as the ride
              ends. It usually takes 1–3 minutes.
            </p>
          </div>
          <BaseButton
            className="mt-8 min-h-14 rounded-full px-7 text-base md:text-base"
            href="#payout-methods"
          >
            Set up a payout method{" "}
            <ArrowRightIcon className="size-5 rotate-90" />
          </BaseButton>
        </div>
        <div
          className="phone-stage h-64 self-end md:h-96 lg:h-[32rem]"
          data-revealed="true"
        >
          {["account", "payout"].map((screen) => (
            <div
              className="phone self-start"
              key={screen}
              data-position={screen === "payout" ? "current" : "next"}
            >
              <Image
                unoptimized
                loading="eager"
                src={`/journeys/${screen}.webp`}
                width={720}
                height={1471}
                alt={
                  screen === "payout"
                    ? "Mobile money and bank options in Add Payout Method"
                    : "Driver profile with Payout Methods"
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
    <div className="text-slate-950">
      <section
        id="payout-flow"
        className="story-width section-anchor py-14 md:py-20"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="story-heading max-w-xl">How digital payouts work</h2>
          <div>
            <p className="story-heading text-red-700">1–3 minutes</p>
            <p className="mt-2 font-semibold text-slate-700">
              Typical processing time after each ride
            </p>
          </div>
        </div>
        <ol className="payout-track my-10 grid md:my-14 md:grid-cols-3">
          {payoutFlow.map(({ title, description, Icon }) => (
            <li
              key={title}
              className="relative flex gap-5 pb-8 last:pb-0 md:flex-col md:pr-8 md:pb-0"
            >
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-slate-950 text-3xl text-white">
                <Icon aria-hidden="true" className="size-7" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold md:text-2xl">{title}</h3>
                <p className="mt-2 max-w-sm leading-7 text-slate-700">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-slate-950/15 pt-6">
          <h3 className="text-xl font-bold">Paid in cash?</h3>
          <p className="max-w-3xl leading-7 text-slate-700">
            Collect the fare directly from the rider. The trip appears in your
            history without a separate digital payout.
          </p>
        </div>
      </section>
      <section id="payout-methods" className="section-anchor bg-slate-100">
        <div className="story-width grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="story-heading max-w-xl">Choose where to get paid</h2>
            <ol className="my-8 max-w-lg list-decimal space-y-4 pl-5 leading-7 marker:font-bold">
              {methodSteps.map((step) => (
                <li key={step} className="pl-2">
                  {step}
                </li>
              ))}
            </ol>
            <p className="mb-8 max-w-lg border-t border-slate-950/20 pt-5 font-semibold leading-7">
              Keep your old method active until any pending payout arrives.
            </p>
            <StoreLinks app="driver" />
          </div>
          <video
            className="mx-auto aspect-[9/16] max-h-[70vh] w-full max-w-xs rounded-card bg-slate-950 object-contain"
            controls
            playsInline
            preload="none"
            poster="/journeys/payout.webp"
            aria-label="How to add a payout method in Ecoride Driver"
            src={appSettings.media.driverPayoutMethodsVideoUrl}
          >
            Follow the written instructions to add a payout method.
          </video>
        </div>
      </section>
    </div>
  </PublicLayout>
);
