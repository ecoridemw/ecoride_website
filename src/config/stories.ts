import type { Story } from "@/components/widgets/ride-stories";

export const driverStory: Story = {
  photo: "driver",
  audience: "driver",
  title: ["Time is money,", "drive and earn"],
  text: "As a driver, you go online when you’re ready to drive and keep track of everything: your shifts, your trips, your earnings and more! all in the app.",
  action: { label: "Learn about Driver Payments", href: "/drive/payments" },
};
export const corporateStory: Story = {
  photo: "corporate",
  audience: "corporate",
  title: ["Work trips?", "no stress"],
  text: "Ecoride gives your team a way to book rides for work and keep company travel separate from personal trips.",
};
