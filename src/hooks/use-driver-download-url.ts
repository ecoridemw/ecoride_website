"use client";

import { appSettings } from "@/config/app-settings";
import { useDownloadUrl } from "@/hooks/use-download-url";

export const useDriverDownloadUrl = (): string => {
  const { ios, android } = appSettings.downloadLinks.driver;
  return useDownloadUrl(ios, android);
};
