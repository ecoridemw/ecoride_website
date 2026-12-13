# Website redesign by journey

The [release inventory](.commits/1.04.089.md) connects the original dependency fix and the 19 redesign PRs to their source changes. Use the [design system](design-system.md) for implementation rules. The linked screenshots capture the redesign at that point in time.

## Choosing an app

[Home](docs/ideas/home.jpg) opens with “A ride simplified” and the same passenger photo as Ride. Manual selection changes the portrait, heading, action and audience caption together. Riders and drivers see both stores for their app. Corporate visitors can email the team. The header turns light when the visitor scrolls.

The header menu uses compact store graphics with one row per app. The footer offers the same destinations and adds text labels beside Facebook, Instagram and X icons. Ride and Drive each offer only their own app in those two locations. All other public layouts offer both. The larger store badges remain in the main content.

## Following a trip

| Preview | What visitors can do |
| --- | --- |
| [Ride](docs/ideas/ride.jpg) | Read three stories under the same Ride caption. Follow destination selection, confirmation, payment, pickup and sharing. Find a landmark or schedule a ride. |
| [Drive](docs/ideas/drive.jpg) | Review going online, shifts, trips, returning riders, account and payout setup. Continue to registration or payment help. |
| [Corporate](docs/ideas/corporate.jpg) | Find a company, review its policy and choose a company ride. The walkthrough heading links Ecoride Rider to the Ride page. |
| [About](src/page-views/about-page.tsx) | Find the Blantyre office, open a map, call or follow one of six anchored sections. |

The walkthroughs replace the proposed scrolling gallery with manual steps. Arrows and direct selectors stay available. The heading divider and duplicate fraction are gone. On devices with a fine pointer and hover support, the phone under the pointer comes forward at 1.1×. Touch-only layouts keep both frames at their resting sizes. Reduced motion preserves the selected screen and copy. Without scripting, visitors can read the remaining instructions as a list.

## Managing payments and access

[Driver payments](docs/ideas/driver-payments.jpg) separates cash collection from digital earnings. A three-step timeline shows processing starting immediately after each completed ride. Processing usually takes 1–3 minutes. The bank or mobile money provider determines arrival. Drivers can follow the written setup or play the recording.

[Account deletion](docs/ideas/account-deletion.jpg) explains which app to open, verification, retention and support. Rider deletion and Driver Disable allow eligible recovery within 30 days. Immediate Driver deletion is irreversible. The website provides instructions only.

## Reading policies

[Terms](docs/ideas/terms.jpg) and [Privacy](docs/ideas/privacy-policy.jpg) share a document switcher and put the title and dates first. A desktop outline stays in view while a mobile disclosure keeps the first section close to the title. The source documents and section identifiers are unchanged. The [browser guide](docs/testing/website-layout.md) describes how to check these journeys.
