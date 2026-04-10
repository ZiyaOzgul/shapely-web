import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo + wordmark */}
        <a href="/" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="Shapely" width={80} height={80} />
          <span className="text-xl font-bold text-[#191C1D] tracking-tight">
            Shapely
          </span>
        </a>

        {/* Nav links — desktop only */}
        <div className="hidden md:flex items-center gap-6">
          {/* Section links */}
          <a href="/#features" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Features
          </a>
          <a href="/#how-it-works" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            How It Works
          </a>
          <a href="/#platforms" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Platforms
          </a>

          {/* Divider */}
          <div className="w-px h-4 bg-black/15" />

          {/* Page links */}
          <a href="/privacy" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Privacy
          </a>
          <a href="/terms" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Terms
          </a>
          <a href="/contact" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Contact
          </a>
        </div>

        {/* CTA */}
        <a
          href="#"
          className="bg-gradient-to-r from-[#5865F2] to-[#571BC1] rounded-full px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
        >
          Get the App
        </a>
      </div>
    </nav>
  );
}
