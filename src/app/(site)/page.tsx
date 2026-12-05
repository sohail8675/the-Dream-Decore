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
  ServicesSection,
  StatsSection,
  TestimonialsSection,
  ThemesStrip,
  Ticker,
  WhyUsSection,
  WorkStrip,
} from "@/components/home/sections";
import { AvailabilityChecker } from "@/components/interactive";
import { getApprovedReviews, getPortfolioEvents, getReviewStats } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [events, reviews, stats] = await Promise.all([
    getPortfolioEvents({ featured: true, limit: 6 }),
    getApprovedReviews(12),
    getReviewStats(),
  ]);

  return (
    <>
      <Hero rating={stats.average} reviewCount={stats.total} />

      <div className="container-x relative z-20 -mt-10 sm:-mt-14" data-reveal>
        <AvailabilityChecker />
      </div>

      <div className="mt-16 overflow-hidden py-4">
        <Ticker />
      </div>

      <ServicesSection />
      <WorkStrip />
      <GrandEntriesSection />
      <StatsSection />
      <EventTypesSection />
      <WhyUsSection />
      <PortfolioPreview events={events} />
      <ProcessSection />
      <PackagesPreview />
      <ThemesStrip />
      <TestimonialsSection
        reviews={reviews.map((r) => ({ id: r.id, name: r.name, location: r.location, eventType: r.eventType, rating: r.rating, message: r.message }))}
        average={stats.average}
        total={stats.total}
      />
      <InstagramSection />
      <FaqSection />
      <CtaBanner />
      <CallBand />
    </>
  );
}
