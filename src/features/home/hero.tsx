/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-accent font-semibold text-sm tracking-widest uppercase">
                Welcome to BookHub
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
                Discover Your Next Favorite Book
              </h1>
              <p className="text-lg text-foreground/70 max-w-lg leading-relaxed text-balance">
                Explore thousands of curated titles across all genres. From
                literary classics to contemporary bestsellers, find your next
                great read with BookHub.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition flex items-center justify-center gap-2 group">
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-3 border-2 border-foreground/20 text-foreground font-semibold rounded-lg hover:border-foreground/40 hover:bg-secondary transition">
                Learn More
              </button>
            </div>

            <div className="flex gap-8 pt-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">50K+</p>
                <p className="text-sm text-foreground/60">Books Available</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">100K+</p>
                <p className="text-sm text-foreground/60">Happy Readers</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">Free Shipping</p>
                <p className="text-sm text-foreground/60">On Orders $50+</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0  from-accent/20 to-primary/20 rounded-2xl" />
            <img
              src="/stack-of-beautiful-books-on-shelf.jpg"
              alt="Stack of beautiful books"
              className="w-full h-full object-cover rounded-2xl relative z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
