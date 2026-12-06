import type { Metadata } from "next";
import ContentView from "./content-view";
export const metadata: Metadata = {
  title: "Reviews",
  description: "Read reviews from families and businesses who celebrated with The Dream Decors in Kadapa — and share your own experience.",
};
export default function Page() { return <ContentView />; }
