import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of wedding, birthday, party plot, entry, indoor, outdoor decorations and grand entries by The Dream Decors, Kadapa.",
};

export default function Page() { return <ContentView />; }
