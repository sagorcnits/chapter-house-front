"use client";

import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground">
            Stay Updated
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Subscribe to our newsletter and get exclusive deals, new releases,
            and reading recommendations delivered to your inbox.
          </p>
        </div>

        <form
          className="flex flex-col sm:flex-row gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/20 border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition flex items-center justify-center gap-2 group whitespace-nowrap"
          >
            Subscribe
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-sm text-primary-foreground/70">
          No spam, just great books. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
