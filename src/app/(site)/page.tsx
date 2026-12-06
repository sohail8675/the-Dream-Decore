import { ManagedHome } from "@/lib/cms/context";
import { CallBand, CtaBanner } from "@/components/decor";
import { Hero } from "@/components/home/Hero";
import {
  EventTypesSection,
  FaqSection,
  GrandEntriesSection,
  InstagramSection,
  PackagesPreview,
  PortfolioPreview,
  ProcessSection,
  StatsSection,
  TestimonialsSection,
  ThemesStrip,
  Ticker,
  WhyUsSection,
  WorkStrip,
} from "@/components/home/sections";
import { AvailabilityChecker } from "@/components/interactive";
import { getApprovedReviews, getPortfolioEvents, getReviewStats } from "@/lib/queries";

export default async function HomePage() {
  const [events, reviews, stats] = await Promise.all([
    getPortfolioEvents({ featured: true, limit: 6 }),
    getApprovedReviews(12),
    getReviewStats(),
  ]);

  return (
    <ManagedHome sections={{
      hero: <Hero rating={stats.average} reviewCount={stats.total} />,
      availability: <div className="container-x relative z-20 -mt-10 sm:-mt-14"><AvailabilityChecker /></div>,
      ticker: <div className="mt-16 overflow-hidden py-4"><Ticker /></div>,
      work: <WorkStrip />,
      entries: <GrandEntriesSection />,
      stats: <StatsSection />,
      occasions: <EventTypesSection />,
      why: <WhyUsSection />,
      portfolio: <PortfolioPreview events={events} />,
      process: <ProcessSection />,
      packages: <PackagesPreview />,
      themes: <ThemesStrip />,
      reviews: <TestimonialsSection reviews={reviews.map((r) => ({ id: r.id, name: r.name, location: r.location, eventType: r.eventType, rating: r.rating, message: r.message }))} average={stats.average} total={stats.total} />,
      instagram: <InstagramSection />,
      faq: <FaqSection />,
      cta: <CtaBanner />,
      call: <CallBand />,
    }} />
  );
}
