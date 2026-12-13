import Link from "next/link";
import { version } from "../../../package.json";
import { appSettings, type DownloadApp } from "@/config/app-settings";
import { headerNavigation } from "@/config/site-content";
import { FacebookIcon, InstagramIcon, SiteTitleIcon, XIcon } from "@/icons";

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  X: XIcon,
};

export const SiteFooter = ({ apps }: { apps: DownloadApp[] }) => (
  <footer className="bg-slate-950 text-white">
    <div className="story-width py-12 lg:py-20 [&_a:hover]:underline [&_a]:underline-offset-4">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label="Ecoride home">
            <SiteTitleIcon className="-ml-1.5 w-36 md:w-44" />
          </Link>
          <p className="mt-4 text-white/80">Made in Malawi.</p>
          <nav
            aria-label="Social media"
            className="mt-4 flex flex-wrap gap-x-3 text-sm"
          >
            {appSettings.socialLinks.map(({ href, label }) => {
              const Icon = socialIcons[label];
              return (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 min-w-11 items-center gap-1.5"
                >
                  <Icon aria-hidden="true" fontSize="small" />
                  {label}
                </a>
              );
            })}
          </nav>
        </div>
        <nav aria-label="Explore" className="grid content-start gap-4">
          {headerNavigation.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link href="/drive/payments">Driver payments</Link>
        </nav>
        <div className="grid content-start gap-4">
          {apps.map((app) => (
            <div key={app.label}>
              <p className="font-bold">{app.label} app</p>
              <div className="mt-2 flex flex-wrap gap-x-4 text-sm text-white/80">
                <a
                  className="py-2"
                  aria-label={app.label + " on the App Store"}
                  href={app.ios}
                >
                  App Store
                </a>
                <a
                  className="py-2"
                  aria-label={app.label + " on Google Play"}
                  href={app.android}
                >
                  Google Play
                </a>
              </div>
            </div>
          ))}
        </div>
        <address className="grid content-start gap-3 text-sm leading-6 not-italic">
          <p>{appSettings.addressLines.join(", ")}</p>
          {appSettings.phoneNumbers.map((phone) => (
            <a key={phone} href={"tel:" + phone.replaceAll(" ", "")}>
              {phone}
            </a>
          ))}
          <a className="break-all" href={"mailto:" + appSettings.supportEmail}>
            {appSettings.supportEmail}
          </a>
        </address>
      </div>
      <nav
        aria-label="Legal"
        className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-sm text-white/80"
      >
        <Link href="/about/terms">Terms</Link>
        <Link href="/about/privacy-policy">Privacy policy</Link>
        <Link href="/ecoride-user/delete-me">Account deletion</Link>
        <small className="basis-full whitespace-nowrap text-sm tabular-nums text-white/65 sm:ml-auto sm:basis-auto">
          Website v{version}
        </small>
      </nav>
    </div>
  </footer>
);
