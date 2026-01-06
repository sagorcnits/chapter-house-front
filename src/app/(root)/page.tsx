import Newsletter from "@/components/global/newsletter";
import Categories from "@/features/home/categories";
import FeaturedBooks from "@/features/home/featured-books";
import Hero from "@/features/home/hero";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedBooks />
      <Categories />
      <Newsletter />
    </main>
  );
}
