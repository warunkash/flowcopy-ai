import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            FlowCopy
          </span>
          <span className="text-xs bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full">AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors">
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            Start free →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-24 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></span>
          Powered by Claude AI — the world&apos;s best copywriter
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Stop writing copy.{" "}
          <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            Start converting.
          </span>
        </h1>
        <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
          Generate landing pages, cold emails, ads, and social posts that actually convert — in under 30 seconds.
          No more blank-page anxiety.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="w-full sm:w-auto bg-gradient-to-r from-violet-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25"
          >
            Generate 5 copies free →
          </Link>
          <Link
            href="#pricing"
            className="w-full sm:w-auto border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/5 transition-colors"
          >
            See pricing
          </Link>
        </div>
        <p className="text-white/30 text-sm mt-4">No credit card required · 5 free generations</p>
      </section>

      {/* Social proof */}
      <section className="border-y border-white/10 py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-x-12 gap-y-4 text-white/40 text-sm">
          <span>✦ Used by 1,200+ founders</span>
          <span>✦ 50,000+ copies generated</span>
          <span>✦ 4.9★ average rating</span>
          <span>✦ 10x faster than writing manually</span>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-4">
          Everything you need to write copy that sells
        </h2>
        <p className="text-white/50 text-center mb-14 text-lg">5 copy formats, infinite variations</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "🚀", title: "Landing Page Copy", desc: "Headlines, subheads, benefits, testimonials, FAQs — complete page in 30 seconds." },
            { icon: "📧", title: "Cold Email Sequences", desc: "Outreach + 2 follow-ups with sky-high open rates. No spam triggers." },
            { icon: "📱", title: "Social Media Posts", desc: "Twitter, LinkedIn, Instagram, and TikTok scripts — all platform-native." },
            { icon: "🎯", title: "Ad Copy", desc: "Google Ads, Meta Ads, and YouTube scripts optimized for clicks and conversions." },
            { icon: "🛒", title: "Product Descriptions", desc: "Amazon-ready, SEO-optimized descriptions that make products irresistible." },
            { icon: "⚡", title: "Instant Generation", desc: "Claude AI generates expert-level copy in under 30 seconds, every time." },
          ].map((f) => (
            <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-14">Loved by founders &amp; marketers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah K.", role: "SaaS Founder", quote: "Wrote our entire landing page in 15 minutes. Conversion rate went from 2.1% to 6.8%. This thing pays for itself 100x over." },
              { name: "Marcus T.", role: "B2B Sales Lead", quote: "My cold email reply rate jumped from 3% to 14% using FlowCopy sequences. My quota is at 140% this quarter." },
              { name: "Priya M.", role: "E-commerce Owner", quote: "Rewrote all 200 product descriptions in one afternoon. Organic search traffic up 40% in 3 weeks. Insane ROI." },
            ].map((t) => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-white/70 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-4">Simple, honest pricing</h2>
        <p className="text-white/50 text-center mb-14 text-lg">Less than a coffee per day for unlimited copy</p>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="border border-white/20 rounded-2xl p-8">
            <div className="text-lg font-bold mb-1">Free</div>
            <div className="text-4xl font-black mb-2">$0</div>
            <div className="text-white/40 text-sm mb-6">5 generations to try it out</div>
            <ul className="space-y-3 text-sm text-white/60 mb-8">
              {["5 copy generations", "All 5 copy formats", "Full-length outputs", "No expiry"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-violet-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/register"
              className="block text-center border border-white/30 rounded-lg py-3 font-semibold hover:bg-white/5 transition-colors"
            >
              Start free
            </Link>
          </div>
          <div className="bg-gradient-to-b from-violet-500/20 to-pink-500/10 border border-violet-500/40 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full">
              MOST POPULAR
            </div>
            <div className="text-lg font-bold mb-1">Pro</div>
            <div className="text-4xl font-black mb-2">
              $19<span className="text-lg font-normal text-white/50">/mo</span>
            </div>
            <div className="text-white/40 text-sm mb-6">Unlimited generations forever</div>
            <ul className="space-y-3 text-sm text-white/80 mb-8">
              {["Unlimited generations", "All 5 copy formats", "Priority AI (faster)", "Generation history", "Cancel anytime"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-violet-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/register"
              className="block text-center bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-lg py-3 font-bold hover:opacity-90 transition-opacity"
            >
              Start free → upgrade later
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-transparent to-violet-950/30">
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          Your competition is already<br />using AI. Are you?
        </h2>
        <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
          Join 1,200+ founders and marketers generating copy that converts. Start free in 30 seconds.
        </p>
        <Link
          href="/register"
          className="inline-block bg-gradient-to-r from-violet-500 to-pink-500 text-white px-10 py-4 rounded-xl font-bold text-xl hover:opacity-90 transition-opacity shadow-2xl shadow-violet-500/30"
        >
          Get 5 free generations →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <span className="font-bold text-white/60">FlowCopy AI</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms</Link>
            <Link href="mailto:hello@flowcopy.ai" className="hover:text-white/60 transition-colors">Contact</Link>
          </div>
          <span>© 2025 FlowCopy AI. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
