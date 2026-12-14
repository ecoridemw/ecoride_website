import { AppGuides } from "@/components/widgets/app-guides";
import { AppTour } from "@/components/widgets/app-tour";
import { RideStories } from "@/components/widgets/ride-stories";
import { riderSteps } from "@/config/app-tours";
import { PublicLayout } from "@/layouts/public-layout";

export const RidePage = () => (
  <PublicLayout pageKey="ride" tone="light" overlayHeader>
    <RideStories
      stories={[
        {
          photo: "passenger",
          audience: "rider",
          title: ["You choose how", "You move"],
          text: "From a morning commute to a lift home, choose your ride and see the fare before you book.",
        },
        {
          photo: "booking",
          audience: "rider",
          title: ["Book for", "later"],
          text: "Set your route and choose a pickup time for a trip you have coming up.",
        },
        {
          photo: "journey",
          audience: "rider",
          title: ["Share the", "journey"],
          text: "Let people you trust follow your ride and see when you’re due to arrive.",
        },
      ]}
    />
    <AppTour label="How to book a ride" steps={riderSteps} />
    <AppGuides
      guides={[
        {
          screen: "pickup",
          alt: "Map selector for a drop-off",
          title: "Meet at a landmark",
          text: "If you know the building but not the address, use Map to set the location. Check the pin before you confirm.",
        },
        {
          screen: "time",
          alt: "Schedule a Ride with pickup and drop-off time options",
          title: "Plan ahead",
          text: "Tap Now to switch to a scheduled ride. Choose the date and time, then review your booking.",
        },
      ]}
      href="/corporate"
      action="Travelling for work?"
    />
  </PublicLayout>
);
