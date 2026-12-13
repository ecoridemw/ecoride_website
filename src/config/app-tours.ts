export type TourStep = {
  screen: string;
  label: string;
  heading: string;
  copy: string;
  alt: string;
  tap?: [number, number];
};

export const riderSteps: TourStep[] = [
  {
    screen: "start",
    label: "Home",
    heading: "Where to?",
    copy: "Open Ecoride and tap Where to? You can also start from a favourite place, like home or work.",
    alt: "Rider Home with Where to? above favourite places",
    tap: [26, 51],
  },
  {
    screen: "search",
    label: "Destination",
    heading: "Plan your route",
    copy: "Check the pickup location and search for your destination. Use the map to find a spot without a street address.",
    alt: "Pickup and destination fields with a map shortcut",
    tap: [43, 44],
  },
  {
    screen: "confirm",
    label: "Fare",
    heading: "Choose a ride",
    copy: "Compare the available rides and fares. Tap the payment method to change how you’ll pay.",
    alt: "Ride types, fare estimates and the selected payment method",
    tap: [87, 84],
  },
  {
    screen: "pay",
    label: "Payment",
    heading: "Pay your way",
    copy: "Choose cash or a saved mobile money account. To use your wallet balance first, switch on Apply Wallet.",
    alt: "Payment Methods with wallet, cash and Airtel Money options",
    tap: [80, 41],
  },
  {
    screen: "pin",
    label: "Pickup",
    heading: "Pin your pickup",
    copy: "Tap Confirm Ride, then move the map until the pin is right where you’ll meet your driver. Confirm the pin to send your request.",
    alt: "Pickup map with the Confirm Pick-up Pin button",
    tap: [51, 90],
  },
  {
    screen: "safety",
    label: "Safety",
    heading: "Stay connected",
    copy: "Save trusted people in SafetyHub. Once you have a ride, share your trip so someone you trust can follow along.",
    alt: "SafetyHub with Ecoride Pass and Trusted People",
    tap: [84, 72],
  },
];
