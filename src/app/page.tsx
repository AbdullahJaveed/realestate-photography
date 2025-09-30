import React from 'react';
import VisualizationShowcase from '@/components/home/visualization-showcase';
import Hero from '@/components/home/home-banner';
import ServiceShowcase from '@/components/home/services-overview';
import TrustPicturesSection from '@/components/home/dont-trust-pic';
import VisionToLife from '@/components/home/vision-to-life';
import VirtualStagingShowcase from '@/components/home/home-before-after';
import { tabData } from '@/components/homedata/before-after-data';
import TeamSection from '@/components/home/home-team';
import DiscussProjectForm from '@/components/home/discuss-project';
import TestimonialSection from '@/components/home/testimonial-section';
import OurSpeciality from '@/components/home/our-specialities';

interface Props {
  searchParams?: Record<string, string | string[]>;
}
export default function Home({ searchParams }: Props) {
  const tab = Array.isArray(searchParams?.tab)
    ? searchParams.tab[0]
    : searchParams?.tab || "virtual-staging";

  const activeTab = tabData[tab as keyof typeof tabData] || tabData["virtual-staging"];

  return (
    <div>
      <Hero />
      <OurSpeciality />
      <ServiceShowcase />
      <VisualizationShowcase />
      <TrustPicturesSection />
      <VisionToLife />
      <VirtualStagingShowcase current={activeTab} />
      <TeamSection />
      <TestimonialSection />
      <DiscussProjectForm />
    </div>
  );
}
