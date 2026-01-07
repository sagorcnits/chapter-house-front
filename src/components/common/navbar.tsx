"use client";

import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-serif text-2xl font-bold text-primary"
          >
            <span className="text-primary">📚</span>
            Chapter House
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#featured"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Featured
            </Link>
            <Link
              href="#categories"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Categories
            </Link>
            <Link
              href="#"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Best Sellers
            </Link>
            <Link
              href="#"
              className="text-foreground/80 hover:text-foreground transition"
            >
              About
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 *:cursor-pointer">
            <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-secondary transition">
              <Search className="w-5 h-5" />
            </button>
            <button className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-secondary transition">
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-secondary transition">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-secondary transition"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="#featured"
              className="block px-4 py-2 rounded-lg hover:bg-secondary transition"
            >
              Featured
            </Link>
            <Link
              href="#categories"
              className="block px-4 py-2 rounded-lg hover:bg-secondary transition"
            >
              Categories
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 rounded-lg hover:bg-secondary transition"
            >
              Best Sellers
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 rounded-lg hover:bg-secondary transition"
            >
              About
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
