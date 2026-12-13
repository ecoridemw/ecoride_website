import Link from "next/link";
import { appSettings } from "@/config/app-settings";
import { headerNavigation } from "@/config/site-content";
import { SiteTitleIcon } from "@/icons";

export const SiteFooter = () => (
  <footer className="bg-slate-950 text-white">
    <div className="mx-auto max-w-content-wide px-4 py-12 md:px-6 lg:px-8 lg:py-20 [&_a:hover]:underline [&_a]:underline-offset-4">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label="Ecoride home">
            <SiteTitleIcon className="w-36 md:w-44" />
          </Link>
          <p className="mt-4 text-white/80">Made in Malawi.</p>
          <div className="mt-4 flex gap-5 text-sm">
            {appSettings.socialLinks.map(({ href, label }) => (
              <a key={href} href={href} className="py-3">
                {label}
              </a>
            ))}
          </div>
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
          {Object.values(appSettings.downloadLinks).map((app) => (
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
      </nav>
    </div>
  </footer>
);
