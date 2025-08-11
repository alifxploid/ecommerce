import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/sections/HeroSection";
import CategoriesGrid from "@/components/sections/CategoriesGrid";
import FeaturedProducts from "@/components/sections/FeaturedProducts";

export default function Home() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <HeroSection />
        <CategoriesGrid />
        <FeaturedProducts />
      </div>
    </MainLayout>
  );
}
