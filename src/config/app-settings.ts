const driverPayoutMethodsVideoUrl =
  process.env.NEXT_PUBLIC_DRIVER_PAYOUT_METHODS_VIDEO_URL ||
  "https://media.ecoridemw.com/videos/iphone-17-pro_payout-method-add-720p.mp4";

// export this content for site wide use, such as in the header, footer, or contact page
export const appSettings = {
  siteName: "Ecoride",
  siteUrl: "https://ecoridemw.com",
  loginUrl: "https://app.ecoridemw.com/login",
  supportEmail: "support@ecoridemw.com",
  addressLines: [
    "Blantyre City, Victoria Avenue",
    "Meridian House, First Floor",
  ],
  phoneNumbers: ["+265 893 236 026", "+265 995 006 101"],
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/ecoride" },
    { label: "Instagram", href: "https://www.instagram.com/ecoride_mw" },
    { label: "X", href: "https://www.twitter.com/ecoride1" },
  ],
  downloadLinks: {
    rider: {
      label: "Rider",
      ios: "https://apps.apple.com/za/app/ecoride/id6764668342",
      android:
        "https://play.google.com/store/apps/details?id=com.computemore.ecoride",
    },
    driver: {
      label: "Driver",
      ios: "https://apps.apple.com/za/app/ecoride-driver/id6765518718",
      android:
        "https://play.google.com/store/apps/details?id=com.computemore.ecoridedriver",
    },
  },
  media: {
    driverPayoutMethodsVideoUrl,
  },
} as const;

export type DownloadApp =
  (typeof appSettings.downloadLinks)[keyof typeof appSettings.downloadLinks];
