import type { SVGProps } from "react";

// The four-colour mark from the Google Play badge in public/journeys.
export const GooglePlayIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 108 108" aria-hidden="true" {...props}>
    <path
      fill="#4285F4"
      d="M6 12a12 12 0 0 1 1-5l46 47L7 101a12 12 0 0 1-1-5Z"
    />
    <path fill="#34A853" d="M7 7A12 12 0 0 1 24 2l50 29-22 24Z" />
    <path fill="#EA4335" d="M7 101a12 12 0 0 0 17 5l50-29-22-24Z" />
    <path fill="#FBBC04" d="m51 54 23-23 22 13a12 12 0 0 1 0 20L74 77Z" />
  </svg>
);
