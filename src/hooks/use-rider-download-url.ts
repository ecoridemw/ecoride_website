"use client";

import { useDownloadUrl } from "@/hooks/use-download-url";

const RIDER_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.computemore.ecoride";
const RIDER_APP_STORE_URL =
  "https://apps.apple.com/us/app/ecoride/id6764668342";

export const useRiderDownloadUrl = (): string =>
  useDownloadUrl(RIDER_APP_STORE_URL, RIDER_PLAY_STORE_URL);
