import Header from "@/components/Header";
import About from "@/components/Home/About";
import CustomerTestimonials from "@/components/Home/customer-testimonials";
import Feautures from "@/components/Home/Feautures";
import GemstoneCategories from "@/components/Home/Gems-stone-catogeries";
import Hero from "@/components/Home/Hero";
import NewArrivals from "@/components/Home/new-arival";
import ProductGrid from "@/components/Home/product-grid";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Feautures />
      <ProductGrid />
      <GemstoneCategories />
      <NewArrivals />
      <CustomerTestimonials />
    </div>
  );
}
