import Hero from "../components/Hero";
import About from "../components/About";
import Categories from "../components/Categories";
import Applications from "../components/Applications";
import Transformation from "../components/Transformation";
import Products from "../components/Products";
import Process from "../components/Before";
import Testimonials from "../components/Testimonials";
import Counter from "@/components/Counter";
import ShadeSelector from "@/components/ShadeSelector";
import WhyRyka from "@/components/WhyRyka";
import SpaceMarquee from "@/components/SpaceMarquee";
import Before from "../components/Before";
import ContactSection from "@/components/ContactSection";
import { getAllProducts, getProductHref } from "@/lib/catalog";
import FAQSection from "@/components/FAQSection";
import SupplyNetwork from "@/components/SupplyNetwork";
import ClienteleMarquee from "@/components/ClienteleMarquee";

const premiumHeroProducts = new Set([
  "Nexus Evo",
  "Nexus Canvas",

  "Floatex",
  "Sky Hung",
  "Miniput",
  "Lil-Waves",
  "Lil-Shine",
  "Slice Cut",
]);

const heroProducts = getAllProducts().map((product) => ({
  name: product.productName,
  image: product.mainImage.url,
  href: getProductHref(product),
  series: product.series,
  hardware: product.hardware,
  application: product.application,
  featured: premiumHeroProducts.has(product.productName) ? "PREMIUM" : "STANDARD",
}));


export default function Home() {
  return (
    <>
    <h1 className="hidden">Toilet Cubicle Partitions Manufacturer in India</h1>
      <Hero defaultProducts={heroProducts} />
      <Counter />
      <ClienteleMarquee />
      <SpaceMarquee />
      <About />

      <Categories />

      <ShadeSelector />
      <WhyRyka />
      <Applications />
      <Before />
      <Transformation />
      <Testimonials />
      <SupplyNetwork />
      <FAQSection />
      <ContactSection />

      { /* <Products />
      
       */}
    </>
  );
}
