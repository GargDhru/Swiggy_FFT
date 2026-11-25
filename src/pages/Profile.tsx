import { GraduationCap, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { DEMO_CAMPUSES } from '../data/mockData';
import { swiggyMcpService } from '../services/swiggyMcpService';

interface ProfileProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function Profile({ onOpenAuth }: ProfileProps) {
  const { profile, updateProfile, resetDemoWorkspace } = useApp();
  const [name, setName] = useState(profile.name);
  const [campusId, setCampusId] = useState(profile.campusId);
  const [hostelOrBlock, setHostelOrBlock] = useState(profile.hostelOrBlock);
  const [diet, setDiet] = useState(profile.dietaryPreference);

  const mcpStatus = swiggyMcpService.getIntegrationStatus();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      campusId,
      hostelOrBlock,
      dietaryPreference: diet,
    });
  };

  return (
    <AppShell
      title="Student Profile & Settings"
      subtitle="Manage campus preferences, dietary filters, and Swiggy MCP integration status."
      onOpenAuth={onOpenAuth}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#171717]">
              <GraduationCap className="h-5 w-5 text-[#FC8019]" />
              Campus Profile
            </h2>
            <DemoBadge label="Local Demo Persistence" />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#FC8019] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                College Campus
              </label>
              <select
                value={campusId}
                onChange={(e) => setCampusId(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-2.5 text-sm outline-none focus:border-[#FC8019] focus:bg-white"
              >
                {DEMO_CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Hostel / Academic Block
              </label>
              <input
                type="text"
                value={hostelOrBlock}
                onChange={(e) => setHostelOrBlock(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#FC8019] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">
              Dietary Preference
            </label>
            <select
              value={diet}
              onChange={(e) =>
                setDiet(e.target.value as 'all' | 'veg' | 'non-veg')
              }
              className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-2.5 text-sm outline-none focus:border-[#FC8019] focus:bg-white"
            >
              <option value="all">All Food (Veg & Non-Veg)</option>
              <option value="veg">Pure Vegetarian</option>
              <option value="non-veg">Non-Veg Friendly</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#E56D0A]"
            >
              <Save className="h-4 w-4" /> Save Preferences
            </button>
            <button
              type="button"
              onClick={resetDemoWorkspace}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#737373] hover:text-[#171717]"
            >
              <RotateCcw className="h-4 w-4" /> Reset Demo Data
            </button>
          </div>
        </form>

        {/* Swiggy MCP Architecture Card */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#171717]">
              <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
              Swiggy MCP Service Layer
            </h2>
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#737373]">
              {mcpStatus.mode === 'mcp_connected' ? 'MCP Configured' : 'Mock Fallback'}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#737373]">
            Campus Circle separates live Swiggy MCP capabilities from local demo data. When
            no official MCP endpoint is configured, the prototype runs safely on local sample
            datasets.
          </p>

          <div className="space-y-2.5">
            {mcpStatus.capabilities.map((cap) => (
              <div
                key={cap.name}
                className="rounded-xl border border-neutral-100 bg-[#F7F7F5] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#171717]">{cap.name}</span>
                  <span className="text-[10px] font-semibold text-[#C25700]">
                    Requires Official Access
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#737373]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
