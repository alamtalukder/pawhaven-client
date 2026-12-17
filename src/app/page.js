import FeaturedPets from "@/components/FeaturedPets";
import Hero from "@/components/Hero";
import PetCareTips from "@/components/PetCareTips";
import SuccessStories from "@/components/SuccessStories";
import WhyAdoptPets from "@/components/WhyAdoptPets";

export default function Home() {
  return (
    <main>
      
      <Hero/>
      <FeaturedPets/>
      <WhyAdoptPets/>
      <SuccessStories/>
      <PetCareTips/>
  
    </main>
  );
}
