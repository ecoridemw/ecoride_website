import Link from "next/link";
import { PublicLayout } from "@/layouts/public-layout";

export default function NotFound() {
  return (
    <PublicLayout pageKey="home" tone="light">
      <section className="story-width py-24 text-slate-950">
        <p className="mb-5 font-bold">404</p>
        <h1 className="story-heading">We can’t find this page.</h1>
        <Link
          className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-4 font-bold text-white"
          href="/"
        >
          Back to Home
        </Link>
      </section>
    </PublicLayout>
  );
}
