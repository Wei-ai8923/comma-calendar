import { Link, useLocation } from "wouter";
import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getAllItems, getThemeLine } from "@/data/calendarData";
 
const LOGO_DARK = "https://d2xsxph8kpxj0f.cloudfront.net/310519663413437025/NQghmLkwcbxke8KSTCTMmT/comma-logo-dark-correct_15422e1b.png";

 
export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<ReturnType<typeof getAllItems>>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
 
  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);
 
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const all = getAllItems();
    const filtered = all.filter(
      (r) =>
        r.item.name.toLowerCase().includes(q) ||
        r.item.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.monthName.includes(q)
    ).slice(0, 20);
    setSearchResults(filtered);
  }, [searchQuery]);
 
  // Close search on navigation
  useEffect(() => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  }, [location]);
 
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-[#1a1a1a] text-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <img src={LOGO_DARK} alt="逗點教室" className="w-8 h-8 rounded-full" />
            <span className="font-semibold text-sm tracking-wide">行銷話題行事曆</span>
          </Link>
 
          <div className="relative" ref={searchRef}>
            {searchOpen ? (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜尋行銷項目..."
                    className="w-48 sm:w-64 h-8 pl-3 pr-8 text-sm bg-white/10 border border-white/20 rounded text-white placeholder:text-white/50 focus:outline-none focus:border-white/40"
                  />
                  <button
                    onClick={() => { setSearchOpen(false); setSearchQuery(""); setSearchResults([]); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                </div>
 
                {/* Search Results Dropdown */}
                {searchResults.length > 0 && (
                  <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                    {searchResults.map((r, i) => {
                      const theme = getThemeLine(r.themeLineId);
                      return (
                        <Link
                          key={i}
                          href={`/month/${r.monthId}`}
                          className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-400">{r.monthName}</span>
                            {theme && (
                              <span className={`text-xs px-1.5 py-0.5 rounded ${theme.bgColor} ${theme.color}`}>
                                {theme.name}
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-medium text-gray-900">{r.item.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">{r.item.description}</div>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {searchQuery.trim() && searchResults.length === 0 && (
                  <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                    <div className="px-4 py-6 text-center text-sm text-gray-400">
                      找不到相關結果
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
              >
                <Search size={16} />
                <span className="hidden sm:inline">搜尋</span>
              </button>
            )}
          </div>
        </div>
      </header>
 
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
 
      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 mt-12">
        <div className="container text-center space-y-1">
          <p className="text-[11px] text-gray-500 tracking-widest">教育可以不一樣，讓我們一起熱血變強吧！</p>
          <p className="text-xs text-gray-400">逗點教室 品牌行銷處 — 行銷話題行事曆</p>
        </div>
      </footer>
    </div>
  );
}
