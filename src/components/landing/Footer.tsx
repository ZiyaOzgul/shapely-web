export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[#F8F9FA] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          <span className="text-[#191C1D] font-bold text-xl tracking-tight">Shapely</span>
          <nav className="flex items-center gap-6 text-sm text-gray-400">
            <a href="/privacy" className="hover:text-[#191C1D] transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-[#191C1D] transition-colors">Terms of Service</a>
            <a href="/contact" className="hover:text-[#191C1D] transition-colors">Contact</a>
          </nav>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-400">
          <span>© 2026 Shapely. All rights reserved.</span>
          <span>Build by Ziya Özgül</span>
        </div>
      </div>
    </footer>
  );
}
