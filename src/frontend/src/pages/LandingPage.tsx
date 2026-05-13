import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { ValuePropsSection } from "@/components/landing/ValuePropsSection";
import { usePlatformMessaging, usePlatformStats } from "@/hooks/use-backend";

export default function LandingPage() {
  const { data: messaging, isLoading: msgLoading } = usePlatformMessaging();
  const { data: stats, isLoading: statsLoading } = usePlatformStats();

  function cms(key: string): string | undefined {
    return messaging?.find(([k]) => k === key)?.[1];
  }

  return (
    <div data-ocid="landing.page">
      <HeroSection
        headline={cms("heroHeadline")}
        subheading={cms("heroSubheading")}
        isLoading={msgLoading}
      />
      <StatsSection stats={stats ?? null} isLoading={statsLoading} />
      <ValuePropsSection
        props={[
          { title: cms("valueProp1Title"), desc: cms("valueProp1Desc") },
          { title: cms("valueProp2Title"), desc: cms("valueProp2Desc") },
          { title: cms("valueProp3Title"), desc: cms("valueProp3Desc") },
        ]}
        isLoading={msgLoading}
      />
      <HowItWorksSection
        steps={[
          cms("howItWorksStep1"),
          cms("howItWorksStep2"),
          cms("howItWorksStep3"),
          cms("howItWorksStep4"),
        ]}
        isLoading={msgLoading}
      />
    </div>
  );
}
