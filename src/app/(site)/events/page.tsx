import type { Metadata } from "next";
import ContentView from "./content-view";
export const metadata: Metadata = {
  title: "Events We've Organised",
  description: "Weddings, birthdays, party plots, grand entries, indoor & outdoor events organised and decorated by The Dream Decors across Kadapa district.",
};
export default function Page() { return <ContentView />; }
