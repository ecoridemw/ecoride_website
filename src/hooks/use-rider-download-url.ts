"use client";

import { appSettings } from "@/config/app-settings";
import { useDownloadUrl } from "@/hooks/use-download-url";

export const useRiderDownloadUrl = (): string => {
  const { ios, android } = appSettings.downloadLinks.rider;
  return useDownloadUrl(ios, android);
};
