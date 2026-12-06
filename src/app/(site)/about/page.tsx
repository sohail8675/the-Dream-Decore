import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet The Dream Decors — a passionate event management & balloon decoration team from Kadapa that turns your moments into beautiful memories.",
};

export default function Page() { return <ContentView />; }
