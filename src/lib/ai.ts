const PROMPTS: Record<string, (input: string) => string> = {
  "landing-page": (input) => `You are an expert conversion copywriter. Write compelling landing page copy for the following product/service:

${input}

Provide:
1. **Headline** (powerful, benefit-focused, max 10 words)
2. **Subheadline** (expands on headline, 1-2 sentences)
3. **Value Proposition** (3 bullet points with emojis)
4. **Social Proof Section** (3 fake but realistic testimonials)
5. **CTA** (strong call-to-action button text + supporting text)
6. **FAQ** (3 common objections answered)

Format with clear sections. Make it punchy and conversion-optimized.`,

  "cold-email": (input) => `You are a B2B cold email expert with a 40%+ open rate track record. Write a cold email for:

${input}

Provide:
1. **Subject Line** (curiosity-driven, max 7 words, no spam triggers)
2. **Email Body** (personalized opening, pain point, value prop, social proof, CTA)
3. **Follow-up #1** (3 days later, different angle)
4. **Follow-up #2** (7 days later, break-up email)

Keep emails under 100 words each. Be human, not salesy.`,

  "social-post": (input) => `You are a viral social media expert. Create engaging posts for:

${input}

Provide posts for:
1. **Twitter/X** (280 chars, hook + value + CTA, include hashtags)
2. **LinkedIn** (professional tone, story format, 150-200 words)
3. **Instagram Caption** (conversational, 100 words, 5 relevant hashtags)
4. **Short-form video script** (TikTok/Reels, 30-second hook script)

Make each platform-native and shareable.`,

  "ad-copy": (input) => `You are a performance marketing specialist. Write high-converting ad copy for:

${input}

Provide:
1. **Google Search Ad** (3 headlines 30 chars, 2 descriptions 90 chars, display URL)
2. **Facebook/Instagram Ad** (primary text 125 chars, headline 40 chars, description 30 chars)
3. **YouTube Pre-roll Script** (first 5 seconds hook + 25 second pitch)
4. **A/B variants** (2 alternative headlines for each)

Focus on benefits over features. Include clear CTAs.`,

  "product-desc": (input) => `You are an e-commerce copywriter who specializes in boosting conversion rates. Write product descriptions for:

${input}

Provide:
1. **Short Description** (50 words, SEO-optimized)
2. **Full Description** (200 words, benefits-focused, scannable)
3. **Bullet Points** (5 key features/benefits with icons)
4. **SEO Meta Description** (160 chars)
5. **Amazon-style A+ Content** (story + features + use cases)

Make it persuasive and search-engine friendly.`,
};

export async function generateCopy(type: string, userInput: string): Promise<string> {
  const promptFn = PROMPTS[type];
  if (!promptFn) throw new Error("Unknown generation type");

  const prompt = promptFn(userInput);

  const response = await fetch(
    `${process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1"}/chat/completions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        "X-Title": "FlowCopy AI",
      },
      body: JSON.stringify({
        model: "anthropic/claude-opus-4.6",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1500,
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`AI API error: ${err}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
