import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Receipt,
  Sparkles,
  TrendingUp,
  Users,
  Utensils,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { useApp } from '../context/AppContext';
import { DEMO_RESTAURANTS } from '../data/mockData';

interface LandingPageProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

const POPULAR_CAMPUS_DISHES = [
  {
    name: 'Veg Thali',
    price: '₹95',
    tag: 'Under ₹99',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Paneer Roll',
    price: '₹99',
    tag: 'Late Night',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Masala Dosa',
    price: '₹89',
    tag: 'Morning Hit',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Chole Bhature',
    price: '₹89',
    tag: 'Lunch Saver',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Margherita Pizza',
    price: '₹139',
    tag: 'Group Split',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Crispy Burger',
    price: '₹99',
    tag: 'Under ₹99',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Dum Biryani',
    price: '₹149',
    tag: 'Most Ordered',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Cheese Sandwich',
    price: '₹85',
    tag: 'Study Fuel',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
  },
];

const FAQS = [
  {
    q: 'How does Swiggy Campus Circle lower food costs for students?',
    a: 'Students combine individual meals into a shared Group Order to unlock tiered group discounts, split packaging fees, and choose Campus Pickup bays with zero delivery fees.',
  },
  {
    q: 'How does automatic bill splitting handle different item prices?',
    a: 'Our deterministic split engine lets groups choose Split by Items (each friend pays only for their dishes plus a fair share of fees/discounts) or Split Equally, always reconciling rounding to the exact rupee.',
  },
  {
    q: 'Are the restaurants, prices, and pickup locations live Swiggy data?',
    a: 'This is a functional product prototype for Swiggy Food for Thought 2026–27. Unless an official Swiggy MCP endpoint is connected, restaurants, offers, and payments run on clearly labeled sample demo data.',
  },
  {
    q: 'Can I test the full student journey without creating an account?',
    a: 'Yes! Click "Continue as Demo Student" anywhere to jump straight into the student dashboard, group ordering, bill splitting, campus pickup, and AI Food Buddy.',
  },
];

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  const { loginAsDemoStudent } = useApp();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleStartGroup = () => {
    loginAsDemoStudent();
    navigate('/groups');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#171717]">
      <Navbar onOpenAuth={onOpenAuth} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-neutral-200/70 bg-gradient-to-b from-[#FFFDF9] to-[#F7F7F5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FC8019]/30 bg-[#FC8019]/10 px-3.5 py-1 text-xs font-semibold text-[#C25700]">
              <Sparkles className="h-3.5 w-3.5" />
              Swiggy Food for Thought 2026–27 • Campus Innovation Prototype
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Good Food. Great Friends.{' '}
              <span className="text-[#FC8019]">Better Prices.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#737373] sm:text-lg">
              Your campus food experience, reimagined. Discover affordable meals, order together
              and enjoy smarter food delivery with Swiggy Campus Circle.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E56D0A]"
              >
                Explore Campus Food
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={handleStartGroup}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] shadow-2xs transition hover:border-[#171717]"
              >
                Start a Group Order
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-[#737373]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                Under-₹99 Student Meals
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                Auto-Split Group Bills
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                Zero-Fee Campus Pickup
              </span>
            </div>
          </div>

          {/* HERO PRODUCT MOCKUP */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-6"
          >
            {/* Floating Savings Card */}
            <div className="absolute -left-2 -top-5 z-20 hidden rounded-2xl border border-[#16A34A]/25 bg-white px-4 py-3 shadow-lg sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                Illustrative UI Preview
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#16A34A]">Your group saved ₹120</p>
            </div>

            {/* Floating Group Card */}
            <div className="absolute -bottom-5 -right-2 z-20 hidden rounded-2xl border border-neutral-200 bg-[#171717] px-4 py-3 text-white shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-[#16A34A]" />
                <p className="text-xs font-semibold">4 friends are ordering</p>
              </div>
              <p className="mt-0.5 text-[11px] text-neutral-400">
                Pickup at Hostel Block A Circle
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FC8019]">
                    Live Group Order Mockup
                  </span>
                  <h3 className="text-base font-bold text-[#171717]">
                    Hostel Block A Dinner Squad
                  </h3>
                </div>
                <span className="rounded-full bg-[#16A34A]/10 px-3 py-1 text-xs font-semibold text-[#16A34A]">
                  3 of 4 ready
                </span>
              </div>

              {/* Order Progress */}
              <div className="my-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#737373]">Group completion</span>
                  <span className="font-semibold text-[#171717]">75%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-3/4 rounded-full bg-[#FC8019]" />
                </div>
              </div>

              {/* Friends & Individual Amounts */}
              <div className="space-y-2.5">
                {[
                  { name: 'Aarav (You)', item: 'Chicken Dum Biryani', amount: '₹144', color: '#FC8019' },
                  { name: 'Priya N.', item: 'Subz Dum Biryani', amount: '₹109', color: '#16A34A' },
                  { name: 'Rohan V.', item: 'Paneer Tikka Biryani', amount: '₹127', color: '#2563EB' },
                  { name: 'Ananya G.', item: 'Selecting dish...', amount: 'Pending', color: '#9333EA' },
                ].map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between rounded-xl border border-neutral-100 bg-[#F7F7F5] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: m.color }}
                      >
                        {m.name.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#171717]">{m.name}</p>
                        <p className="text-[11px] text-[#737373]">{m.item}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#171717]">{m.amount}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FFFDF9] p-3 text-xs ring-1 ring-neutral-200">
                <div className="flex items-center gap-2 text-[#737373]">
                  <MapPin className="h-4 w-4 text-[#FC8019]" />
                  <span>Pickup: Hostel Block A • 8:45 PM</span>
                </div>
                <span className="font-bold text-[#16A34A]">₹0 Delivery</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. CAMPUS FOOD DISCOVERY SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FC8019]">
              Campus Food Discovery
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Student Favourites Around College
            </h2>
            <p className="mt-1.5 text-sm text-[#737373]">
              Realistic sample menu items curated for Indian college budgets.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FC8019] hover:underline"
          >
            Browse full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {POPULAR_CAMPUS_DISHES.map((dish) => (
            <Link
              key={dish.name}
              to="/explore"
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-36 overflow-hidden bg-neutral-100">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#171717] shadow-xs">
                  {dish.tag}
                </span>
              </div>
              <div className="flex items-center justify-between p-3.5">
                <span className="text-sm font-semibold text-[#171717]">{dish.name}</span>
                <span className="text-sm font-bold text-[#FC8019]">{dish.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. AFFORDABLE MEALS + 3. GROUP ORDERING + 4. CAMPUS PICKUP + 5. REWARDS */}
      <section className="border-y border-neutral-200 bg-[#F7F7F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FC8019]">
              Built for Campus Life
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Four pillars that make everyday college meals smarter
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Utensils,
                title: 'Affordable Under-₹99 Meals',
                desc: 'Curated student thalis, dosas, rolls, and bowls priced for daily hostel budgets.',
                to: '/explore',
                cta: 'See Under ₹99',
              },
              {
                icon: Users,
                title: 'Group Ordering & Auto Split',
                desc: 'Share one invite link with your hostel wing. Everyone picks their meal and pays only their share.',
                to: '/groups',
                cta: 'Try Group Order',
              },
              {
                icon: MapPin,
                title: 'Smart Campus Pickup',
                desc: 'Batch-collect at Main Gate, Library Entrance, or Hostel Block A with zero delivery fees.',
                to: '/pickup',
                cta: 'Explore Pickup Bays',
              },
              {
                icon: Award,
                title: 'Circle Points & Rewards',
                desc: 'Earn simulated Circle Points on every group order and redeem them for meal vouchers.',
                to: '/rewards',
                cta: 'View Rewards',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FC8019]/10 text-[#FC8019]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#171717]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#737373]">{card.desc}</p>
                  </div>
                  <Link
                    to={card.to}
                    className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#FC8019] hover:underline"
                  >
                    {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FC8019]">
            How It Works
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            From craving to campus pickup in 3 steps
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Users,
              title: 'Start or Join a Circle',
              desc: 'Pick a campus restaurant, set a deadline, and share the invite link with hostel or library friends.',
            },
            {
              step: '02',
              icon: Receipt,
              title: 'Add Meals & Auto-Split',
              desc: 'Each student adds their own food. Campus Circle applies group discounts and splits bills to the rupee.',
            },
            {
              step: '03',
              icon: Clock,
              title: 'Collect at Campus Bay',
              desc: 'Track kitchen progress and collect your sealed order at the chosen campus pickup bay.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#FC8019]">STEP {item.step}</span>
                  <Icon className="h-5 w-5 text-[#737373]" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#171717]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#737373]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. BUSINESS IMPACT SECTION */}
      <section className="border-y border-neutral-200 bg-[#171717] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FC8019]">
              Swiggy Business Impact (Illustrative Pilot Model)
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Higher order values, lower delivery cost per meal, stronger Gen-Z retention.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              By batching 3–5 student orders into single Campus Pickup drops, Swiggy turns
              low-margin solo ₹99 orders into profitable ₹500+ group baskets while building
              habitual daily engagement on campuses.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/business"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E56D0A]"
              >
                <TrendingUp className="h-4 w-4" />
                View Business Pilot Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  loginAsDemoStudent();
                  navigate('/dashboard');
                }}
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Launch Student Demo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { label: 'Target Group Basket', value: '₹612', note: 'Illustrative pilot avg' },
              { label: 'Delivery Cost Drop', value: 'Batch', note: '1 drop for 4+ students' },
              { label: 'Partner Restaurants', value: `${DEMO_RESTAURANTS.length} Demo`, note: 'Sample campus kitchens' },
              { label: 'Student Savings', value: '18–25%', note: 'Via group + pickup' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-neutral-400">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-0.5 text-[11px] text-[#FC8019]">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#171717]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#737373] transition ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-neutral-200 bg-[#F7F7F5] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold text-[#171717]">Swiggy Campus Circle</p>
            <p className="mt-1 text-xs text-[#737373]">
              Food for Thought 2026–27 Competition Prototype • Simulated Demo Data & Payments
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-medium text-[#737373]">
            <Link to="/explore" className="hover:text-[#171717]">
              Explore Food
            </Link>
            <Link to="/groups" className="hover:text-[#171717]">
              Group Orders
            </Link>
            <Link to="/pickup" className="hover:text-[#171717]">
              Campus Pickup
            </Link>
            <Link to="/food-buddy" className="hover:text-[#171717]">
              AI Food Buddy
            </Link>
            <Link to="/business" className="hover:text-[#171717]">
              Business Pilot
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
