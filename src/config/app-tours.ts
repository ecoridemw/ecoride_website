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

export const driverSteps: TourStep[] = [
  {
    screen: "online",
    label: "Home",
    heading: "Start your shift",
    copy: "Check your current vehicle on Home. When you’re ready for ride requests, switch from offline to online.",
    alt: "Driver Home showing the offline switch and example seven-day earnings of MWK 346,791",
    tap: [86, 24],
  },
  {
    screen: "shift",
    label: "Trips",
    heading: "Look back at a shift",
    copy: "Open Shift Summary to see closed shifts, newest first. Tap a shift to review the trips you took.",
    alt: "Closed shifts with trip counts and totals",
    tap: [84, 41],
  },
  {
    screen: "details",
    label: "Earnings",
    heading: "Check a fare",
    copy: "Open a trip to review the pickup, drop-off and fare. Tap Earnings statement for a breakdown of what you earned.",
    alt: "Sample Trip Details with the Earnings statement button",
    tap: [48, 62],
  },
  {
    screen: "favorites",
    label: "Riders",
    heading: "See familiar faces",
    copy: "Open Favorite Riders to see who saved you for a future trip and how many rides you’ve shared.",
    alt: "Favorite Riders showing example riders and shared trips",
  },
  {
    screen: "account",
    label: "Account",
    heading: "Manage your account",
    copy: "Open Profile for account settings and support. Under Financials & Compliance, tap Payout Methods.",
    alt: "Driver profile with security, help and payout options",
    tap: [47, 80],
  },
  {
    screen: "payout",
    label: "Payouts",
    heading: "Choose a payout method",
    copy: "Add your mobile money or bank details in the Driver app. Choose a default method and save it for your payouts.",
    alt: "Add Payout Method with mobile money providers and a bank option",
    tap: [31, 22],
  },
];

export const companySteps: TourStep[] = [
  {
    screen: "company",
    label: "Membership",
    heading: "Find your company",
    copy: "Open Corporate from Rider Home. Check your membership and see which company will be billed before you book.",
    alt: "Ecoride Corporate Hub with membership, policy and company activity",
    tap: [44, 48],
  },
  {
    screen: "policy",
    label: "Travel policy",
    heading: "Check the rules",
    copy: "Review your company’s limits and approval requirements. Add a business purpose or other trip details when asked.",
    alt: "Company travel policy with limits, approvals and required details",
    tap: [52, 89],
  },
  {
    screen: "confirm",
    label: "Booking",
    heading: "Book for work",
    copy: "Select Ecoride Corporate for an eligible trip. Confirm the ride and pickup point. Find company-funded rides later in Corporate activity.",
    alt: "Available ride types including Ecoride Corporate",
    tap: [74, 61],
  },
];
