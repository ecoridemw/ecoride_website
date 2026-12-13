import { AppGuides } from "@/components/widgets/app-guides";
import { AppTour } from "@/components/widgets/app-tour";
import { RideStories } from "@/components/widgets/ride-stories";
import { driverSteps } from "@/config/app-tours";
import { driverStory } from "@/config/stories";
import { PublicLayout } from "@/layouts/public-layout";

export const DrivePage = () => (
  <PublicLayout pageKey="drive" tone="light" overlayHeader>
    <RideStories stories={[driverStory]} />
    <AppTour
      label="Inside Ecoride Driver"
      steps={driverSteps}
      audience="driver"
    />
    <p className="bg-slate-950 px-4 py-4 text-center text-sm text-white">
      Screens show fictional trips and earnings. Actual earnings vary.
    </p>
    <AppGuides
      guides={[
        {
          screen: "signup",
          alt: "Driver Registration with four application steps",
          title: "New to driving?",
          text: "Register in Ecoride Driver and verify your identity. You can add vehicle details and compliance documents later. Complete them within 30 days and get approval before going online.",
        },
        {
          screen: "payout",
          alt: "Mobile money and bank payout options",
          title: "Getting paid",
          text: "Check which fares you’ve collected in cash and which are paid digitally. Keep your payout details up to date for transfers.",
        },
      ]}
      href="/drive/payments"
      action="How driver payouts work"
    />
  </PublicLayout>
);
