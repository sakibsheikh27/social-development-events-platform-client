import Banner from "@/components/Banner";
import FeatureSection from "@/components/Feature";
import GallerySection from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import NavbarProfile from "@/components/Profile";
import RecentEvents from "@/components/RecentEvents";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <FeatureSection></FeatureSection>
      <RecentEvents></RecentEvents>
      <GallerySection></GallerySection>
      <Newsletter></Newsletter>
      <NavbarProfile></NavbarProfile>
    </div>
  );
}
