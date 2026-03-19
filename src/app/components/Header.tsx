import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/images/dream_logo.jpeg";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-0 rounded-lg flex items-center justify-center" style={{ minWidth: 64, minHeight: 64, background: 'transparent' }}>
              <img
                src={logo}
                alt="Dream Big Builders Logo"
                className="w-16 h-16 object-contain rounded shadow"
                style={{ background: '#fff', display: 'block' }}
                onError={e => { e.currentTarget.style.display = 'none'; }}
              />
              <span className="sr-only">Logo not found</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Dream Big Builders</h1>
              <p className="text-xs text-amber-400">Building Your Dreams</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  isActive(item.path)
                    ? "text-amber-400"
                    : "text-white hover:text-amber-400"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-2 rounded-lg transition-colors"
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-slate-700">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 px-4 transition-colors ${
                  isActive(item.path)
                    ? "text-amber-400 bg-slate-800"
                    : "text-white hover:bg-slate-800"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block mt-4 bg-amber-500 hover:bg-amber-600 text-slate-900 px-4 py-3 rounded-lg text-center transition-colors"
            >
              Get a Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
