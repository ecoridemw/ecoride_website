import Image from "next/image";
import Link from "next/link";
import { BaseButton } from "@/components/ui/base-button";
import { GuideSteps } from "@/components/widgets/guide-steps";
import { StoreLinks } from "@/components/widgets/ride-stories";
import { appSettings } from "@/config/app-settings";
import { ArrowRightIcon } from "@/icons";
import { PublicLayout } from "@/layouts/public-layout";

const payoutFlow = [
  {
    title: "A rider pays in the app",
    description:
      "Once you complete the trip, the digital fare appears in your driver balance.",
  },
  {
    title: "Ecoride reviews your balance",
    description:
      "Ecoride checks completed trips, fees and any adjustments from support or trip reviews.",
  },
  {
    title: "Ecoride sends your payout",
    description:
      "During the payout window shown in the Driver app, Ecoride sends cleared earnings to your default payout method.",
  },
  {
    title: "Your provider completes the transfer",
    description:
      "The time it takes for the money to reach you depends on your bank or mobile money provider.",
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
              Find out when digital fares reach you and choose where to receive
              your money.
            </p>
          </div>
          <BaseButton
            className="mt-8 min-h-12 rounded-full px-6"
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
      <section className="story-width grid gap-8 py-14 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="story-heading max-w-lg">How digital payouts work</h2>
          <div className="mt-8 max-w-md border-l-4 border-[var(--bg-color-primary)] pl-5">
            <h3 className="text-xl font-bold">Paid in cash?</h3>
            <p className="mt-2 leading-7 text-slate-700">
              You collect cash directly from the rider. The trip still appears
              in your activity history, but the fare is separate from digital
              payouts.
            </p>
          </div>
        </div>
        <GuideSteps steps={payoutFlow} />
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
