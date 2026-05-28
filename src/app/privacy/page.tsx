import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 max-w-3xl mx-auto">
      <Link href="/" className="text-violet-400 text-sm hover:text-violet-300 mb-8 inline-block">← Back</Link>
      <h1 className="text-3xl font-black mb-8">Privacy Policy</h1>
      <div className="prose prose-invert space-y-6 text-white/70 leading-relaxed">
        <p><strong className="text-white">Last updated:</strong> May 2025</p>
        <h2 className="text-white text-xl font-bold">What we collect</h2>
        <p>We collect your email address and name when you register. We store the text you enter for generating copy and the resulting outputs to improve our service.</p>
        <h2 className="text-white text-xl font-bold">How we use it</h2>
        <p>Your data is used solely to provide the FlowCopy AI service. We do not sell your data to third parties. Generation inputs may be used to improve AI output quality.</p>
        <h2 className="text-white text-xl font-bold">Payments</h2>
        <p>Payments are processed by Stripe. We do not store your card details.</p>
        <h2 className="text-white text-xl font-bold">Contact</h2>
        <p>Email us at <a href="mailto:hello@flowcopy.ai" className="text-violet-400">hello@flowcopy.ai</a> for any privacy requests.</p>
      </div>
    </div>
  );
}
