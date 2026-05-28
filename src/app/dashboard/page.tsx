"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type User = { id: string; email: string; name?: string; plan: string; credits: number };

const COPY_TYPES = [
  { id: "landing-page", label: "Landing Page", icon: "🚀", placeholder: "Describe your product/service, target audience, and main benefit. E.g. 'AI scheduling tool for busy founders that eliminates back-and-forth emails'" },
  { id: "cold-email", label: "Cold Email", icon: "📧", placeholder: "Who are you targeting and what do you offer? E.g. 'Reaching out to e-commerce store owners to offer my Shopify analytics SaaS that increases revenue 20%'" },
  { id: "social-post", label: "Social Posts", icon: "📱", placeholder: "What do you want to promote or share? E.g. 'Announcing our new feature that lets users export reports as PDF with one click'" },
  { id: "ad-copy", label: "Ad Copy", icon: "🎯", placeholder: "What product/service and who is the audience? E.g. 'Online fitness coaching for busy professionals who want to lose 20 lbs without going to a gym'" },
  { id: "product-desc", label: "Product Description", icon: "🛒", placeholder: "Describe your product's features, materials, and ideal buyer. E.g. 'Wireless noise-canceling headphones, 40hr battery, for remote workers and travelers'" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(COPY_TYPES[0]);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [upgradeRequired, setUpgradeRequired] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(({ user }) => {
        if (!user) { router.push("/login"); return; }
        setUser(user);
        setLoading(false);
      });
  }, [router]);

  async function handleGenerate() {
    if (!input.trim()) return;
    setError("");
    setUpgradeRequired(false);
    setOutput("");
    setGenerating(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedType.id, input }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        if (data.upgradeRequired) setUpgradeRequired(true);
        return;
      }
      setOutput(data.output);
      if (user) setUser({ ...user, credits: data.credits ?? user.credits, plan: data.plan ?? user.plan });
    } finally {
      setGenerating(false);
    }
  }

  async function handleUpgrade() {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  function copyOutput() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-xl font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            FlowCopy AI
          </span>
          <div className="flex items-center gap-4">
            {user?.plan === "free" ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/50">
                  <span className="text-white font-semibold">{user.credits}</span> credits left
                </span>
                <button
                  onClick={handleUpgrade}
                  className="bg-gradient-to-r from-violet-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  Upgrade to Pro $19/mo →
                </button>
              </div>
            ) : (
              <span className="text-sm bg-violet-500/20 text-violet-300 px-3 py-1 rounded-full">
                ✦ Pro — Unlimited
              </span>
            )}
            <span className="text-sm text-white/40">{user?.email}</span>
            <button onClick={handleLogout} className="text-sm text-white/30 hover:text-white/60 transition-colors">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-black mb-1">Generate Copy</h1>
          <p className="text-white/40 text-sm">Choose a format, describe your product, and get expert copy in seconds.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Input */}
          <div className="space-y-6">
            {/* Type selector */}
            <div>
              <label className="block text-sm text-white/60 mb-3">Copy Type</label>
              <div className="grid grid-cols-5 gap-2">
                {COPY_TYPES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { setSelectedType(t); setOutput(""); setError(""); }}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-xs font-medium transition-all ${
                      selectedType.id === t.id
                        ? "border-violet-500 bg-violet-500/20 text-white"
                        : "border-white/10 bg-white/5 text-white/50 hover:bg-white/10"
                    }`}
                  >
                    <span className="text-lg">{t.icon}</span>
                    <span className="text-center leading-tight">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div>
              <label className="block text-sm text-white/60 mb-3">
                Describe your product or goal
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={6}
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-violet-500 transition-colors resize-none text-sm leading-relaxed"
                placeholder={selectedType.placeholder}
              />
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-white/25">{input.length} chars</span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg">
                {error}
                {upgradeRequired && (
                  <button
                    onClick={handleUpgrade}
                    className="ml-2 underline font-semibold hover:no-underline"
                  >
                    Upgrade to Pro →
                  </button>
                )}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={generating || !input.trim()}
              className="w-full bg-gradient-to-r from-violet-500 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {generating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                  Generating copy...
                </>
              ) : (
                <>
                  {selectedType.icon} Generate {selectedType.label}
                </>
              )}
            </button>

            {user?.plan === "free" && (
              <p className="text-center text-white/30 text-xs">
                {user.credits} free {user.credits === 1 ? "generation" : "generations"} remaining ·{" "}
                <button onClick={handleUpgrade} className="text-violet-400 hover:text-violet-300">
                  Upgrade for unlimited
                </button>
              </p>
            )}
          </div>

          {/* Right: Output */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-white/60">Generated Copy</label>
              {output && (
                <button
                  onClick={copyOutput}
                  className="text-xs bg-white/10 hover:bg-white/20 text-white/70 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  {copied ? "✓ Copied!" : "Copy all"}
                </button>
              )}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl min-h-[400px] p-5 relative">
              {output ? (
                <div className="text-sm text-white/80 leading-relaxed whitespace-pre-wrap font-mono">
                  {output}
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-center px-8">
                  {generating ? (
                    <div className="space-y-3">
                      <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <p className="text-white/40 text-sm">Claude is writing your copy...</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-4xl">{selectedType.icon}</div>
                      <p className="text-white/30 text-sm">
                        Your generated {selectedType.label.toLowerCase()} will appear here
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
