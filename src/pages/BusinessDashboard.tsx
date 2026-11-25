import {
  Building2,
  IndianRupee,
  PackageCheck,
  Repeat,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AnalyticsCard } from '../components/dashboard/AnalyticsCard';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { BUSINESS_PILOT_METRICS_DEMO } from '../data/mockData';
import { formatINR } from '../utils/format';

interface BusinessDashboardProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function BusinessDashboard({ onOpenAuth }: BusinessDashboardProps) {
  const m = BUSINESS_PILOT_METRICS_DEMO;

  return (
    <AppShell
      title="Swiggy Campus Pilot — Business Dashboard"
      subtitle="Illustrative pilot data for Food for Thought 2026–27 competition evaluation."
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FC8019]/30 bg-[#FC8019]/10 p-4">
          <div className="flex items-center gap-2.5">
            <Building2 className="h-5 w-5 text-[#C25700]" />
            <p className="text-xs font-medium text-[#171717]">
              <strong>Notice:</strong> All figures below represent{' '}
              <strong>illustrative pilot data</strong> modeled for competition presentation, not
              actual Swiggy live performance.
            </p>
          </div>
          <DemoBadge label="Illustrative Pilot Data" />
        </div>

        {/* 8 KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard
            label="Registered Demo Students"
            value={m.registeredStudents.toLocaleString('en-IN')}
            helper="Across 4 pilot campuses"
            icon={Users}
            accent="orange"
          />
          <AnalyticsCard
            label="Active Group Orders"
            value={m.activeGroupOrders}
            helper="Illustrative daily circles"
            icon={ShoppingBag}
            accent="orange"
          />
          <AnalyticsCard
            label="Simulated Order Value"
            value={formatINR(m.totalSimulatedOrderValue)}
            helper="6-week pilot model"
            icon={IndianRupee}
            accent="green"
          />
          <AnalyticsCard
            label="Avg Group Order Value"
            value={formatINR(m.averageGroupOrderValue)}
            helper="2.1× solo basket benchmark"
            icon={TrendingUp}
            accent="green"
          />
          <AnalyticsCard
            label="Repeat Order Rate"
            value={`${m.repeatOrderRate}%`}
            helper="Illustrative 30-day retention"
            icon={Repeat}
            accent="neutral"
          />
          <AnalyticsCard
            label="Total Student Savings"
            value={formatINR(m.totalStudentSavings)}
            helper="Group discounts + pickup"
            icon={IndianRupee}
            accent="green"
          />
          <AnalyticsCard
            label="Partner Restaurants"
            value={m.partnerRestaurants}
            helper="Campus-adjacent kitchens"
            icon={Store}
            accent="neutral"
          />
          <AnalyticsCard
            label="Pickup Completion Rate"
            value={`${m.pickupCompletionRate}%`}
            helper="Batch campus bay collection"
            icon={PackageCheck}
            accent="green"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#171717]">
                  Weekly Order Volume & Group Adoption
                </h2>
                <p className="text-xs text-[#737373]">
                  Solo vs. Group Orders (Illustrative pilot data)
                </p>
              </div>
              <DemoBadge label="Illustrative" />
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={m.weeklyVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Bar dataKey="soloOrders" name="Solo Orders" fill="#171717" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="groupOrders" name="Group Orders" fill="#FC8019" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#171717]">
                  Average Order Value Growth (₹)
                </h2>
                <p className="text-xs text-[#737373]">
                  Basket expansion as group ordering scales (Illustrative)
                </p>
              </div>
              <DemoBadge label="Illustrative" />
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={m.weeklyVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#737373' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="aov"
                    name="Avg Order Value (₹)"
                    stroke="#16A34A"
                    fill="#16A34A"
                    fillOpacity={0.14}
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Campus Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 p-5">
            <div>
              <h2 className="text-base font-bold text-[#171717]">
                Campus Comparison (Fictional Demo Data)
              </h2>
              <p className="text-xs text-[#737373]">
                Simulated unit economics across four representative Indian campuses
              </p>
            </div>
            <DemoBadge label="Illustrative Pilot Data" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F7F5] text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                <tr>
                  <th className="px-5 py-3.5">Campus</th>
                  <th className="px-5 py-3.5">Demo Students</th>
                  <th className="px-5 py-3.5">Group Adoption</th>
                  <th className="px-5 py-3.5">Avg Group Basket</th>
                  <th className="px-5 py-3.5">Campus Pickup Share</th>
                  <th className="px-5 py-3.5">Repeat Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {m.campusComparison.map((row) => (
                  <tr key={row.campus} className="hover:bg-[#FFFDF9]">
                    <td className="px-5 py-3.5 font-bold text-[#171717]">{row.campus}</td>
                    <td className="px-5 py-3.5 text-[#737373]">
                      {row.students.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#FC8019]">
                      {row.groupAdoption}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#171717]">
                      {row.avgGroupValue}
                    </td>
                    <td className="px-5 py-3.5 text-[#16A34A] font-semibold">
                      {row.pickupShare}
                    </td>
                    <td className="px-5 py-3.5 text-[#171717]">{row.repeatRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
