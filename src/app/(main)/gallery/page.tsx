import VirtualStagingHero from "@/components/virtual-staging/banner";
import GalleryPage from "@/components/virtual-staging/virtual-staging-gallery";

interface PageProps {
  searchParams?: { tab?: string };
}

const VirtualStaging = ({ searchParams }: PageProps) => {
  return (
    <div>
      {/* <VirtualStagingHero />
      <GalleryPage searchParams={searchParams} /> */}
      Virtual Staging
    </div>
  );
};

export default VirtualStaging;
