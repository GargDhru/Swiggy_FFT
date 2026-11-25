import { Menu, ShoppingBag, Users, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface NavbarProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const { user, cart } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const cartCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  const handleHowItWorks = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/#how-it-works');
      return;
    }
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] text-white shadow-sm">
            <Users className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#171717]">
              Campus Circle
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
              by Swiggy • Prototype
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#171717] md:flex">
          <Link to="/explore" className="transition hover:text-[#FC8019]">
            Explore Food
          </Link>
          <Link to="/groups" className="transition hover:text-[#FC8019]">
            Group Orders
          </Link>
          <Link to="/deals" className="transition hover:text-[#FC8019]">
            Campus Deals
          </Link>
          <button
            type="button"
            onClick={handleHowItWorks}
            className="transition hover:text-[#FC8019]"
          >
            How It Works
          </button>
          <Link to="/business" className="text-[#737373] transition hover:text-[#171717]">
            Business Pilot
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {cartCount > 0 && (
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-xs transition hover:border-[#FC8019]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#FC8019]" />
              {cartCount} in cart
            </Link>
          )}
          {user ? (
            <Link
              to="/dashboard"
              className="rounded-xl bg-[#171717] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-neutral-800"
            >
              Open Dashboard
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#171717] transition hover:bg-neutral-100"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-xl bg-[#FC8019] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E56D0A]"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#171717] hover:bg-neutral-100 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-[#FFFDF9] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link to="/explore" onClick={() => setMobileOpen(false)} className="py-1.5">
              Explore Food
            </Link>
            <Link to="/groups" onClick={() => setMobileOpen(false)} className="py-1.5">
              Group Orders
            </Link>
            <Link to="/deals" onClick={() => setMobileOpen(false)} className="py-1.5">
              Campus Deals
            </Link>
            <button type="button" onClick={handleHowItWorks} className="py-1.5 text-left">
              How It Works
            </button>
            <Link to="/business" onClick={() => setMobileOpen(false)} className="py-1.5 text-[#737373]">
              Business Pilot
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-neutral-200 pt-3">
              {user ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#171717] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signin');
                    }}
                    className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#171717]"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="rounded-xl bg-[#FC8019] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
