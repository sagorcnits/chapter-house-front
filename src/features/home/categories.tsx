import { categories } from "@/constants/data/category-data";
import { TCategory } from "@/constants/global";

export default function Categories() {
  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-12">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase">
            Explore By Genre
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Browse Categories
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {categories.map((category: TCategory, id: number) => (
            <div
              key={id}
              className={`relative p-8 rounded-xl border border-border hover:border-accent hover:shadow-md transition group overflow-hidden  ${category.color}`}
            >
              <div className="relative z-10 text-left">
                <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition">
                  {category.name}
                </h3>
                <p className="text-sm text-foreground/60 mt-2">
                  {category.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
