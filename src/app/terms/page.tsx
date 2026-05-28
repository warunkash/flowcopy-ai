import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 max-w-3xl mx-auto">
      <Link href="/" className="text-violet-400 text-sm hover:text-violet-300 mb-8 inline-block">← Back</Link>
      <h1 className="text-3xl font-black mb-8">Terms of Service</h1>
      <div className="space-y-6 text-white/70 leading-relaxed">
        <p><strong className="text-white">Last updated:</strong> May 2025</p>
        <h2 className="text-white text-xl font-bold">Acceptable Use</h2>
        <p>FlowCopy AI may be used for lawful business copywriting purposes. You may not use the service to generate spam, misleading content, or content that violates applicable laws.</p>
        <h2 className="text-white text-xl font-bold">Subscriptions & Billing</h2>
        <p>Pro subscriptions are billed monthly. You may cancel at any time. No refunds are provided for partial billing periods. Free tier includes 5 generations with no time limit.</p>
        <h2 className="text-white text-xl font-bold">Content Ownership</h2>
        <p>You own all copy generated using your inputs. We retain the right to use anonymized inputs to improve the service.</p>
        <h2 className="text-white text-xl font-bold">Disclaimer</h2>
        <p>FlowCopy AI provides AI-generated copy as a starting point. We make no guarantees about conversion rates or outcomes. Always review generated content before publishing.</p>
        <h2 className="text-white text-xl font-bold">Contact</h2>
        <p>Email <a href="mailto:hello@flowcopy.ai" className="text-violet-400">hello@flowcopy.ai</a></p>
      </div>
    </div>
  );
}
