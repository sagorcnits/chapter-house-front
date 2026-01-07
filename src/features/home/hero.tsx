import { ArrowRight, Award, Sparkles, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 py-10 sm:px-6 lg:px-8 overflow-hidden bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-indigo-200 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-900">
                Curated Collection 2026
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                Your Next
                <span className="block bg-linear-to-r from-orange-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Literary Adventure
                </span>
                Starts Here
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Dive into a world of carefully curated books. From timeless
                classics to trending bestsellers, discover stories that inspire,
                educate, and entertain.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 *:cursor-pointer justify-center lg:justify-start">
              <button className="group px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-900 font-semibold rounded-xl border-2 border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
                View Bestsellers
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-indigo-600 justify-center lg:justify-start">
                  <TrendingUp className="w-5 h-5" />
                  <p className="text-2xl font-bold">50K+</p>
                </div>
                <p className="text-sm text-slate-600">Books</p>
              </div>
              <div className="space-y-2 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-purple-600 justify-center lg:justify-start">
                  <Award className="w-5 h-5" />
                  <p className="text-2xl font-bold">100K+</p>
                </div>
                <p className="text-sm text-slate-600">Readers</p>
              </div>
              <div className="space-y-2 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-pink-600 justify-center lg:justify-start">
                  <Sparkles className="w-5 h-5" />
                  <p className="text-2xl font-bold">Free</p>
                </div>
                <p className="text-sm text-slate-600">Shipping</p>
              </div>
            </div>
          </div>

          {/* Hero Image with floating cards */}
          <div className="relative h-125 lg:h-150">
            {/* Main image container */}
            <div className="absolute inset-0 bg-linear-to-br from-indigo-500 to-purple-600 rounded-3xl transform rotate-3 shadow-2xl" />
            <div className="absolute inset-0 bg-white rounded-3xl transform -rotate-3 shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop"
                alt="Stack of beautiful books"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl">
                  ⭐
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">4.9/5</p>
                  <p className="text-xs text-slate-500">Rating</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl animate-float animation-delay-2000">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-2xl">
                  📚
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">2.5K+</p>
                  <p className="text-xs text-slate-500">New Titles</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-6 bg-white rounded-2xl p-4 shadow-xl animate-float animation-delay-4000">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center text-2xl">
                  🚚
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Fast</p>
                  <p className="text-xs text-slate-500">Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
