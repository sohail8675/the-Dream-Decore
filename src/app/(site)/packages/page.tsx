import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description: "Affordable decoration packages for birthdays, weddings, grand entries, ceremonies & corporate events in Kadapa — plus an instant budget estimator.",
};

export default function Page() { return <ContentView />; }
