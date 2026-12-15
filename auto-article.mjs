import fs from 'fs';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('GEMINI_API_KEY not set; skipping article generation.');
  process.exit(0);
}

const file = 'articles.json';
const articles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const topics = [
  'How to Read a US Supplement Facts Label Before Buying Online',
  'Essential Amino Acids vs Whey Protein: Practical Comparison for Adults Over 40',
  'Understanding Nitric Oxide Support: Lifestyle Habits and Supplement Formats',
  'Mitochondrial Health Basics: Sleep, Movement, and Cellular Nutrition Explained',
  'AREDS-2 Eye Nutrition Guide: What Adults Over 55 Should Know About Vision Supplements',
  'Collagen Supplements Buyer Guide: Types, Formats, and What to Check on the Label',
  'Bacopa Monnieri and Ginkgo Biloba: Overview of Common Cognitive Supplement Ingredients',
  'Thyroid Wellness Basics for Women: Nutrition, Lab Testing, and Supplement Safety',
  'Peripheral Nerve Comfort: Everyday Lifestyle Habits and Botanical Supplement Labels',
  'Moringa Oleifera Superfood Guide: Powder vs Veggie Capsules',
  'Liquid Drops vs Capsules: Choosing the Right Supplement Format for Daily Consistency',
  'How to Verify GMP Certification and Refund Policies on Direct-to-Consumer Supplements'
];

const SUBTOPICS = [
  'Daily Amino Acid Intake and Lean Muscle Maintenance After 40',
  'Nitrates, Beetroot, and Vascular Support Basics for Older Adults',
  'Cellular Energy Habits: Movement, Sleep Architecture, and CoQ10 Labels',
  'Macular Carotenoids (Lutein and Zeaxanthin) on Vision Supplement Labels',
  'Type I, II, and III Collagen Peptides: Matching Sources to Goals',
  'Standardized Botanical Extracts vs Whole Herb Powders Explained',
  'Iodine, Selenium, and Nutrient Timing Awareness for Thyroid Wellness',
  'B-Vitamins, Alpha-Lipoic Acid, and Nerve Comfort Label Reading',
  'Third-Party Lab Testing (NSF, USP, ISO) on US Supplement Bottles',
  'Proprietary Blends vs Transparent Milligram Dosages When Comparing Brands'
];

const ANGLES = [
  'US Buyer Label Checklist',
  'Dosage & Serving Size Breakdown',
  'Common Marketing Red Flags',
  'Lifestyle Pairing & Consistency Tips',
  'How to Compare Two Formulas Side by Side'
];

const matrixTopics = SUBTOPICS.flatMap((sub) => ANGLES.map((ang) => `${sub}: ${ang}`));
const scheduledTopic = [...topics, ...matrixTopics].find((t) => !articles.some((a) => a.topic === t));
const isEvergreenMode = !scheduledTopic;
const recentTitles = articles.map((a) => a.title).filter(Boolean).slice(0, 40);
const nextTopic = scheduledTopic || `Evergreen US Supplement Buyer Education Guide (${new Date().toISOString().split('T')[0]})`;

const prompt = isEvergreenMode
  ? `Choose 1 fresh, specific, non-duplicate educational US English topic (550-700 words) helping US consumers read Supplement Facts labels, compare ingredient forms, spot proprietary blend ambiguity, verify GMP/third-party testing, or pair nutrition with daily healthy habits.
Avoid overlapping these recent titles:
${recentTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}
Rules:
- Informational only; NO medical claims, NO cures, NO invented clinical percentages, NO invented prices or discounts.
- Remind readers to review Supplement Facts labels and consult a healthcare professional.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`
  : `Write a neutral, evidence-conscious educational buyer guide in US English (550-700 words) on: "${nextTopic}".
Rules:
- Informational only; NO medical claims, NO cures, NO invented clinical percentages, NO invented prices or discounts.
- Remind readers to review Supplement Facts labels and consult a healthcare professional.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`;

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

async function fetchGeminiWithRetry(url, options, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Gemini API attempt ${attempt + 1}/${maxRetries + 1}...`);
      const res = await fetch(url, options);
      if (res.ok) return res;

      const errorBody = await res.text();
      if (!RETRYABLE_STATUSES.has(res.status)) {
        console.error(`Gemini API non-retryable error (${res.status}):`, errorBody);
        process.exit(0);
      }
      console.error(`Gemini API transient error (${res.status}) on attempt ${attempt + 1}/${maxRetries + 1}:`, errorBody);
    } catch (err) {
      console.error(`Gemini API network/fetch error on attempt ${attempt + 1}/${maxRetries + 1}:`, err?.message || err);
    }

    if (attempt < maxRetries) {
      const delayMs = 5000 * (2 ** attempt);
      console.log(`Waiting ${delayMs / 1000}s before retry ${attempt + 2}/${maxRetries + 1}...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  console.error(`Gemini API failed after ${maxRetries + 1} attempts. Exiting gracefully without breaking deploy.`);
  process.exit(0);
}

const res = await fetchGeminiWithRetry(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  }
);

const raw = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!raw) {
  console.error('Empty Gemini response text.');
  process.exit(0);
}

const parsed = JSON.parse(raw);
const slug = String(parsed.slug || nextTopic).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!articles.some((a) => a.slug === slug)) {
  articles.unshift({
    topic: nextTopic,
    slug,
    title: parsed.title || nextTopic,
    description: parsed.description || nextTopic,
    html: parsed.html || '',
    publishedAt: new Date().toISOString().split('T')[0]
  });
  fs.writeFileSync(file, JSON.stringify(articles, null, 2));
  console.log('Generated new cloud article:', slug);
}
