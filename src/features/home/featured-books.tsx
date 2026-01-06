/* eslint-disable @next/next/no-img-element */
import { books } from "@/constants/data/book-data";
import { TBook } from "@/constants/global";
import { Heart, ShoppingCart } from "lucide-react";

export default function FeaturedBooks() {
  return (
    <section
      id="featured"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-12">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase">
            Popular Right Now
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Featured Selections
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book: TBook) => (
            <div
              key={book.id}
              className="group bg-card rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
            >
              {/* Book Cover */}
              <div className="relative overflow-hidden h-64 bg-muted">
                <img
                  src={book.image || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <button className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition shadow-md hover:shadow-lg">
                  <Heart className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* Book Info */}
              <div className="p-4 space-y-3">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-foreground line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-sm text-foreground/60">{book.author}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-semibold text-foreground">
                      {book.rating}
                    </span>
                  </div>
                  <span className="text-xs text-foreground/50">
                    ({book.reviews} reviews)
                  </span>
                </div>

                {/* Price and Action */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <p className="font-serif text-lg font-bold text-primary">
                    {book.price}
                  </p>
                  <button className="w-9 h-9 bg-accent text-accent-foreground rounded-lg flex items-center justify-center hover:bg-accent/90 transition">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
