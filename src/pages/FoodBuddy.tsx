import { Bot, Plus, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/format';
import { type BuddyResponse, generateFoodBuddyReply } from '../utils/foodBuddyEngine';

interface FoodBuddyProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  buddyData?: BuddyResponse;
}

const SAMPLE_PROMPTS = [
  'I have ₹150. What can I eat?',
  'Suggest vegetarian meals.',
  'Find affordable food for five friends.',
  'Which meal gives the best value?',
  'Suggest food for a late-night study session.',
];

export function FoodBuddy({ onOpenAuth }: FoodBuddyProps) {
  const { addToCart } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initial = generateFoodBuddyReply('I have ₹150. What can I eat?');
    return [
      {
        id: 'welcome-user',
        role: 'user',
        text: 'I have ₹150. What can I eat?',
      },
      {
        id: 'welcome-bot',
        role: 'assistant',
        text: initial.reply,
        buddyData: initial,
      },
    ];
  });

  const handleSend = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    const response = generateFoodBuddyReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: response.reply,
        buddyData: response,
      },
    ]);
    setInput('');
  };

  return (
    <AppShell
      title="AI Food Buddy (Demo)"
      subtitle="Deterministic local recommendation engine grounded in sample campus menus."
      onOpenAuth={onOpenAuth}
    >
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019]/10 text-[#FC8019]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#171717]">Campus Food Buddy</p>
              <p className="text-xs text-[#737373]">
                Local rule-based demo assistant • Uses sample menu prices
              </p>
            </div>
          </div>
          <DemoBadge label="Rule-Based Demo Assistant" />
        </div>

        {/* Quick Prompt Chips */}
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-[#171717] transition hover:border-[#FC8019] hover:text-[#FC8019]"
            >
              <Sparkles className="h-3 w-3 text-[#FC8019]" />
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Thread */}
        <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-[#171717] text-white'
                    : 'bg-[#F7F7F5] text-[#171717]'
                }`}
              >
                <p>{msg.text}</p>
                {msg.buddyData && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.buddyData.detectedCriteria.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#C25700]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {msg.buddyData && (
                <div className="mt-3 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
                  {msg.buddyData.recommendations.map(({ restaurant, item, reason }) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#FFFDF9] p-3.5 shadow-2xs"
                    >
                      <div>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-24 w-full rounded-lg object-cover bg-neutral-100"
                        />
                        <div className="mt-2.5 flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-[#171717]">{item.name}</h4>
                          <span className="text-xs font-bold text-[#FC8019]">
                            {formatINR(item.price)}
                          </span>
                        </div>
                        <p className="text-[11px] font-medium text-[#737373]">
                          {restaurant.name}
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#16A34A]">{reason}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(item, restaurant.id, restaurant.name)}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-[#171717] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#FC8019]"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex gap-2 border-t border-neutral-100 pt-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask e.g. 'Suggest veg meals under ₹99'..."
              className="flex-1 rounded-xl border border-neutral-200 bg-[#F7F7F5] px-4 py-2.5 text-sm outline-none focus:border-[#FC8019] focus:bg-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FC8019] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E56D0A]"
            >
              <Send className="h-4 w-4" /> Ask
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
