import type { Metadata } from "next";
import { site } from "@/lib/site";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call or WhatsApp The Dream Decors on ${site.phoneDisplay}. Event management & decoration in Kadapa, Andhra Pradesh. Instagram @${site.instagramHandle}.`,
};

export default function Page() { return <ContentView />; }
