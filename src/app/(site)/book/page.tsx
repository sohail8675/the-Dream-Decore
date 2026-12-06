import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Book Your Event",
  description: "Book wedding, birthday, party plot, stage, entry, indoor & outdoor decoration with The Dream Decors, Kadapa. Instant estimate and date availability.",
};

export default function Page() { return <ContentView />; }
