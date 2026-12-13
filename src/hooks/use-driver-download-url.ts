"use client";

import { useDownloadUrl } from "@/hooks/use-download-url";

const DRIVER_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.computemore.ecoridedriver";
const DRIVER_APP_STORE_URL =
  "https://apps.apple.com/za/app/ecoride-driver/id6765518718";

export const useDriverDownloadUrl = (): string =>
  useDownloadUrl(DRIVER_APP_STORE_URL, DRIVER_PLAY_STORE_URL);
