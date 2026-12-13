import { redirect } from "next/navigation";

import { appSettings } from "@/config/app-settings";

export default function LoginComingSoonPage() {
  redirect(appSettings.loginUrl);
}
