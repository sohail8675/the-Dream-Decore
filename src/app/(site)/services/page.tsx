import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Wedding, flower, birthday, party plot, entry, stage, indoor and outdoor decorations, plus Fog, Pyro & Car grand entries and add-on services — The Dream Decors, Kadapa.",
};

export default function Page() { return <ContentView />; }
