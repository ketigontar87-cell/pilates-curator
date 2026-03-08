"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">P</span>
              </div>
              <span className="font-display text-xl font-bold">
                Pilates <span className="text-rose-400">Curator</span>
              </span>
            </div>
            <p className="font-body text-gray-400 max-w-sm leading-relaxed">
              Handpicked Pilates videos, scored and organized so you can focus
              on what matters — your practice.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Explore
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#videos" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                Browse Videos
              </a>
              <a href="#how-it-works" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                How It Works
              </a>
              <a href="#quiz" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                Find My Flow
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Levels
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#videos" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                Beginner
              </a>
              <a href="#videos" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                Intermediate
              </a>
              <a href="#videos" className="font-body text-gray-400 hover:text-rose-400 transition-colors text-sm">
                Advanced
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-gray-500">
            &copy; 2026 Pilates Curator. Made with care.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-sm text-gray-500 hover:text-rose-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="font-body text-sm text-gray-500 hover:text-rose-400 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
