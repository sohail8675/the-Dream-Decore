import type { Metadata } from "next";
import ContentView from "./content-view";

export const metadata: Metadata = {
  title: "Track Your Booking",
  description: "Check the status of your decoration booking with The Dream Decors using your booking ID.",
};

export default function Page() { return <ContentView />; }
