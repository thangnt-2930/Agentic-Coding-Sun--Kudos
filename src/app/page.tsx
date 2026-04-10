import { redirect } from "next/navigation";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { HeroSection } from "@/components/homepage/HeroSection";
import { RootFurtherSection } from "@/components/homepage/RootFurtherSection";
import { AwardsSection } from "@/components/homepage/AwardsSection";
import { KudosSection } from "@/components/homepage/KudosSection";
import { WidgetButton } from "@/components/homepage/WidgetButton";

export default function Home() {
  const eventStartDate = process.env.NEXT_PUBLIC_EVENT_START_DATE;

  if (eventStartDate) {
    const eventDate = new Date(eventStartDate);
    if (eventDate.getTime() > Date.now()) {
      redirect("/countdown");
    }
  }

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
      <AppHeader activePath="/" />

      <HeroSection />

      <RootFurtherSection />

      <AwardsSection />

      <div className="py-12 lg:py-20">
        <KudosSection />
      </div>

      <WidgetButton />

      <AppFooter />
    </div>
  );
}
