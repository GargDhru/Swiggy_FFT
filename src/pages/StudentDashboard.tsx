import {
  ArrowRight,
  Award,
  Bot,
  IndianRupee,
  ShoppingBag,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AnalyticsCard } from '../components/dashboard/AnalyticsCard';
import { RestaurantCard } from '../components/food/RestaurantCard';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import {
  DEMO_OFFERS,
  DEMO_RESTAURANTS,
  WEEKLY_ORDER_ACTIVITY_DEMO,
} from '../data/mockData';
import { formatINR } from '../utils/format';

interface StudentDashboardProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function StudentDashboard({ onOpenAuth }: StudentDashboardProps) {
  const { profile, groups, orders } = useApp();
  const navigate = useNavigate();

  const activeGroups = groups.filter((g) => g.status === 'open');

  return (
    <AppShell
      title={`Good afternoon, ${profile.name.split(' ')[0]}`}
      subtitle={`${profile.campusName} • ${profile.hostelOrBlock}`}
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        {/* Top Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard
            label="Total Orders (Demo)"
            value={profile.totalOrders}
            helper="Solo + Group orders"
            icon={ShoppingBag}
            accent="neutral"
          />
          <AnalyticsCard
            label="Student Savings (Demo)"
            value={formatINR(profile.totalSavings)}
            helper="Group discounts + free pickup"
            icon={IndianRupee}
            accent="green"
          />
          <AnalyticsCard
            label="Active Group Circles"
            value={activeGroups.length}
            helper="Ready for friends to join"
            icon={Users}
            accent="orange"
          />
          <AnalyticsCard
            label="Circle Reward Points"
            value={profile.rewardPoints}
            helper="50 pts on next group order"
            icon={Award}
            accent="orange"
          />
        </div>

        {/* Chart + Active Group Orders */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#171717]">Weekly Order Activity</h2>
                <p className="text-xs text-[#737373]">
                  Orders placed & rupees saved this week (sample student data)
                </p>
              </div>
              <DemoBadge label="Sample Data" />
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_ORDER_ACTIVITY_DEMO}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E5E5E5',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="orders" name="Orders" fill="#FC8019" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Group Orders & Quick Actions */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#171717]">Active Group Orders</h2>
                <Link to="/groups" className="text-xs font-semibold text-[#FC8019] hover:underline">
                  Manage all
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {activeGroups.slice(0, 2).map((g) => {
                  const done = g.members.filter((m) => m.hasCompleted).length;
                  return (
                    <Link
                      key={g.id}
                      to={`/groups/${g.id}`}
                      className="block rounded-xl border border-neutral-200 bg-[#F7F7F5] p-3.5 transition hover:border-[#FC8019]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-[#171717]">{g.name}</p>
                        <span className="rounded-full bg-[#16A34A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                          {done}/{g.members.length} ready
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#737373]">
                        {g.restaurantName} • {g.pickupLocationName}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#FC8019]/30 bg-gradient-to-br from-[#FC8019]/10 to-[#FFFDF9] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C25700]">
                <Bot className="h-4 w-4" />
                AI Food Buddy (Demo)
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                Not sure what fits your ₹150 budget?
              </p>
              <p className="mt-1 text-xs text-[#737373]">
                Ask our rule-based campus food assistant for instant meal & group picks.
              </p>
              <Link
                to="/food-buddy"
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FC8019]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask AI Food Buddy
              </Link>
            </div>
          </div>
        </div>

        {/* Available Student Deals + Recent Orders */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#171717]">Available Food Deals (Demo)</h2>
              <Link to="/deals" className="text-xs font-semibold text-[#FC8019] hover:underline">
                View all deals
              </Link>
            </div>
            <div className="space-y-2.5">
              {DEMO_OFFERS.slice(0, 3).map((offer) => (
                <div
                  key={offer.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-neutral-100 bg-[#F7F7F5] p-3"
                >
                  <div className="flex items-start gap-3">
                    <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#FC8019]" />
                    <div>
                      <p className="text-xs font-bold text-[#171717]">{offer.title}</p>
                      <p className="text-[11px] text-[#737373]">{offer.description}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg border border-dashed border-[#FC8019] bg-white px-2.5 py-1 text-[11px] font-bold text-[#C25700]">
                    {offer.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#171717]">Recent Orders</h2>
              <Link to="/tracking" className="text-xs font-semibold text-[#FC8019] hover:underline">
                Track orders
              </Link>
            </div>
            <div className="space-y-2.5">
              {orders.slice(0, 3).map((order) => (
                <Link
                  key={order.id}
                  to="/tracking"
                  className="flex items-center justify-between rounded-xl border border-neutral-100 bg-[#F7F7F5] p-3 transition hover:border-neutral-300"
                >
                  <div>
                    <p className="text-xs font-bold text-[#171717]">
                      {order.restaurantName} • {order.id}
                    </p>
                    <p className="text-[11px] text-[#737373]">
                      {order.items.length} item(s) • {order.pickupLocation}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#171717]">{formatINR(order.total)}</p>
                    <p className="text-[11px] font-semibold capitalize text-[#16A34A]">
                      {order.pickupStatus}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Popular on Your Campus */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#171717]">Popular on Your Campus</h2>
              <p className="text-xs text-[#737373]">
                Sample partner kitchens near {profile.campusName}
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FC8019] hover:underline"
            >
              Explore full catalog <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {DEMO_RESTAURANTS.slice(0, 3).map((rest) => (
              <RestaurantCard
                key={rest.id}
                restaurant={rest}
                ctaLabel="Order Now"
                onSelect={() => navigate(`/explore?restaurant=${rest.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
