import {
  Award,
  BarChart3,
  Bot,
  Compass,
  History,
  LayoutDashboard,
  LogOut,
  MapPin,
  PackageCheck,
  Settings,
  ShoppingBag,
  Tag,
  User as UserIcon,
  Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../ui/LoadingSkeleton';

interface AppShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

const SIDEBAR_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore Food', icon: Compass },
  { to: '/groups', label: 'Group Orders', icon: Users },
  { to: '/pickup', label: 'Campus Pickup', icon: MapPin },
  { to: '/deals', label: 'Student Deals', icon: Tag },
  { to: '/rewards', label: 'Rewards', icon: Award },
  { to: '/food-buddy', label: 'AI Food Buddy', icon: Bot },
  { to: '/tracking', label: 'Order History & Track', icon: History },
  { to: '/profile', label: 'Profile & Settings', icon: Settings },
];

const MOBILE_NAV = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/groups', label: 'Groups', icon: Users },
  { to: '/pickup', label: 'Pickup', icon: PackageCheck },
  { to: '/food-buddy', label: 'Buddy', icon: Bot },
];

export function AppShell({ title, subtitle, children, onOpenAuth }: AppShellProps) {
  const { user, profile, cart, logout, loginAsDemoStudent } = useApp();
  const navigate = useNavigate();
  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#171717]">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-neutral-200 bg-[#FFFDF9] p-4 lg:flex">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-2.5 px-2 pt-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] text-white shadow-sm">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-sm font-bold tracking-tight">Campus Circle</span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                  Swiggy Innovation
                </span>
              </div>
            </Link>

            <nav className="space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#FC8019]/10 font-semibold text-[#C25700]'
                          : 'text-[#737373] hover:bg-neutral-100 hover:text-[#171717]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-neutral-200 pt-4">
              <NavLink
                to="/business"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#171717] text-white'
                      : 'text-[#737373] hover:bg-neutral-100 hover:text-[#171717]'
                  }`
                }
              >
                <BarChart3 className="h-4 w-4 shrink-0" />
                <span>Business Pilot</span>
              </NavLink>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#F7F7F5] p-3">
            {user ? (
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#171717]">{profile.name}</p>
                  <p className="truncate text-[11px] text-[#737373]">{profile.campusName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  title="Sign out"
                  className="rounded-lg p-1.5 text-[#737373] transition hover:bg-white hover:text-[#171717]"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={loginAsDemoStudent}
                className="w-full rounded-xl bg-[#FC8019] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#E56D0A]"
              >
                Continue as Demo Student
              </button>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-8">
          <header className="sticky top-0 z-30 border-b border-neutral-200 bg-[#FFFDF9]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
                    {title}
                  </h1>
                  <DemoBadge label="Prototype Demo" />
                </div>
                {subtitle && <p className="mt-0.5 text-xs text-[#737373] sm:text-sm">{subtitle}</p>}
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  to="/pickup"
                  className="hidden items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-[#171717] shadow-2xs transition hover:border-[#FC8019] sm:inline-flex"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                  <span>{profile.campusName}</span>
                </Link>

                <Link
                  to="/explore"
                  className="relative inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-2xs transition hover:border-[#FC8019]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#FC8019]" />
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FC8019] px-1 text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {!user ? (
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signin')}
                    className="rounded-xl bg-[#171717] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Sign In
                  </button>
                ) : (
                  <Link
                    to="/profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FC8019]/15 text-xs font-bold text-[#C25700] lg:hidden"
                    aria-label="Profile"
                  >
                    <UserIcon className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-neutral-200 bg-[#FFFDF9]/95 px-1 py-1.5 backdrop-blur-md lg:hidden">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  isActive ? 'text-[#FC8019]' : 'text-[#737373]'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
