import Link from "next/link";
import { BaseButton } from "@/components/ui/base-button";
import { GuideSteps } from "@/components/widgets/guide-steps";
import { appSettings } from "@/config/app-settings";
import { ArrowRightIcon, ChevronDownIcon } from "@/icons";
import { PublicLayout } from "@/layouts/public-layout";

const deletionSteps = [
  {
    title: "Verify your identity",
    description:
      "Use the one-time code sent to the contact details on your account. Check which access you’re changing before you confirm.",
  },
  {
    title: "Access stops",
    description:
      "You can no longer book or drive with the affected account. If you chose immediate deletion in Ecoride Driver, you can’t undo it.",
  },
  {
    title: "Restore a frozen account",
    description:
      "For rider deletion or Driver Disable, sign in and verify your identity again within 30 days of confirmation to restore eligible access.",
  },
  {
    title: "After 30 days",
    description:
      "If you haven’t restored a frozen account, permanent deletion follows. Ecoride may still need to keep certain records.",
  },
];

const dataGroups = [
  {
    title: "Profile and access information",
    items: [
      "Name, contact details, and sign-in access",
      "Saved preferences and account settings",
      "Active sessions on the affected app or service",
    ],
  },
  {
    title: "Trip-related records",
    items: [
      "Ride history and trip activity connected to your account",
      "Saved places, convenience settings, and rider-side shortcuts",
      "Driver-side platform access linked to the same account when applicable",
    ],
  },
  {
    title: "Payments, support, and compliance records",
    items: [
      "Billing and payout-related history may be retained where required",
      "Safety, fraud, dispute, and support records may be kept when necessary",
      "Some records may remain in limited form for legal or regulatory obligations",
    ],
  },
  {
    title: "Retention notice",
    paragraphs: [
      "Ecoride may retain limited records where this is needed for legal duties, fraud prevention, payment reconciliation, dispute resolution, platform safety, or other regulatory obligations.",
      "That may include limited transaction, safety, support, or audit records that cannot be removed immediately while those obligations are still active.",
    ],
  },
];

export const DeleteMePage = () => (
  <PublicLayout pageKey="account" tone="light">
    <div className="text-slate-950">
      <section className="section-anchor bg-amber-50" id="future-actions">
        <div className="story-width grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="font-semibold text-amber-900">
              Account help{" "}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>{" "}
              Effective April 27, 2026
            </p>
            <h1 className="story-heading mt-5 max-w-xl text-balance">
              Deleting your Ecoride account
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              Start in the app for the account you want to remove. You can’t
              delete your account on this website.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BaseButton
                className="min-h-12 rounded-full px-5"
                href="#deletion-flow"
                variant="solid-dark"
              >
                What happens next{" "}
                <ArrowRightIcon className="size-5 rotate-90" />
              </BaseButton>
              <BaseButton
                className="min-h-12 rounded-full px-5"
                href="#help-and-support"
                variant="ghost-outline-dark"
              >
                Contact support
              </BaseButton>
            </div>
          </div>
          <div className="max-w-xl self-center space-y-6">
            <h2 className="sr-only">Where to start in each app</h2>
            <div>
              <h3 className="flex items-center gap-3 text-2xl font-extrabold">
                <span className="size-3 rounded-full bg-[var(--bg-color-ride)]" />
                Rider
              </h3>
              <p className="mt-3 leading-7">
                From your account, open <strong>Help &amp; Safety</strong>, then{" "}
                <strong>User Guides</strong>. In the Account guide, open{" "}
                <strong>Delete your account</strong> and tap{" "}
                <strong>Delete my account</strong> to start. You have 30 days to
                restore access after confirmation.
              </p>
            </div>
            <div className="border-t border-amber-900/20 pt-6">
              <h3 className="flex items-center gap-3 text-2xl font-extrabold">
                <span className="size-3 rounded-full bg-[var(--bg-color-primary)]" />
                Driver
              </h3>
              <p className="mt-3 leading-7">
                From Profile, open <strong>Support &amp; Legal</strong>, then{" "}
                <strong>Delete Account</strong>. Choose <strong>Disable</strong>{" "}
                for a 30-day recovery window.
              </p>
              <p className="mt-3 font-bold leading-7 text-amber-950">
                Choosing Delete requests immediate, permanent removal. There’s
                no recovery window.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="deletion-flow"
        className="story-width section-anchor grid gap-8 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"
      >
        <div>
          <h2 className="story-heading max-w-lg">What happens next</h2>
          <p className="mt-5 max-w-md leading-7 text-slate-700">
            If you both ride and drive,{" "}
            <a
              className="font-semibold underline underline-offset-4"
              href="#help-and-support"
            >
              ask support
            </a>{" "}
            which account will be affected before you confirm.
          </p>
        </div>
        <GuideSteps steps={deletionSteps} />
      </section>

      <section className="story-width grid gap-8 pb-14 lg:grid-cols-2 lg:gap-16 lg:pb-20">
        <div>
          <h2 className="story-heading max-w-lg">Your data</h2>
          <Link
            className="mt-4 inline-flex min-h-11 items-center gap-3 font-bold hover:underline"
            href="/about/privacy-policy"
          >
            Read the Privacy Policy <ArrowRightIcon className="size-5" />
          </Link>
        </div>
        <div className="divide-y divide-slate-950/15 border-y border-slate-950/15">
          {dataGroups.map((group) => (
            <details className="group" key={group.title}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">
                {group.title}
                <ChevronDownIcon className="size-5 shrink-0 group-open:rotate-180" />
              </summary>
              {group.items ? (
                <ul className="list-disc space-y-2 pb-6 pl-5 leading-7 text-slate-700">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                group.paragraphs.map((text) => (
                  <p key={text} className="pb-5 leading-7 text-slate-700">
                    {text}
                  </p>
                ))
              )}
            </details>
          ))}
        </div>
      </section>

      <section id="help-and-support" className="section-anchor bg-amber-50">
        <div className="story-width grid gap-8 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h2 className="story-heading">Contact support</h2>
            <p className="mt-4 max-w-lg leading-7">
              Can’t get into the app or need help recovering access? Contact us.
              We may need to verify your identity first.
            </p>
          </div>
          <address className="grid justify-items-start text-lg font-semibold not-italic underline-offset-4">
            <a
              className="flex min-h-11 items-center underline"
              href={`mailto:${appSettings.supportEmail}`}
            >
              {appSettings.supportEmail}
            </a>
            {appSettings.phoneNumbers.map((number) => (
              <a
                className="flex min-h-11 items-center underline"
                key={number}
                href={`tel:${number.replace(/\s+/g, "")}`}
              >
                {number}
              </a>
            ))}
            <p className="mt-3 text-base font-normal">
              {appSettings.addressLines.join(", ")}
            </p>
          </address>
        </div>
      </section>
    </div>
  </PublicLayout>
);
