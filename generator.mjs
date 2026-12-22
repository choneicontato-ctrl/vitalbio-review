import fs from 'fs';
import path from 'path';

const outDir = path.resolve('dist');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// ============================================================
// THEME & PORTAL CONFIG (Master Portal Template v2 — Variant B: Versus Spec Hub)
// ============================================================
const THEME = {
  siteName: 'VitalBio Review',
  siteUrl: 'https://vitalbio-review.pages.dev',
  tagline: 'Independent Dietary Supplement Reviews, Ingredient Overviews & Buyer Guides (US)',
  layoutVariant: 'versus',
  adsenseId: 'ca-pub-9496112845527598',
  ga4Id: 'G-C40CK4476Q',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  colors: {
    primary: '#0f766e',
    primaryDark: '#115e59',
    secondary: '#0f172a',
    accent: '#d97706',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    border: '#e2e8f0',
    success: '#0d9488',
    highlight: '#f0fdfa'
  }
};

const CATEGORIES = [
  'All',
  'Cellular & Energy',
  'Brain, Vision & Balance',
  'Metabolic & Thyroid',
  'Nerve, Joint & Immunity',
  "Men's Vitality"
];

const PRODUCTS = [
  {
    slug: 'advanced-mitochondrial-formula-review',
    name: 'Advanced Mitochondrial Formula',
    category: 'Cellular & Energy',
    badge: 'Cellular Focus',
    format: 'Capsules · Cellular Energy',
    formType: 'capsule',
    bestFor: 'Adults seeking daily cellular energy and mitochondrial support',
    notFor: 'Buyers looking for a stimulant-heavy instant pre-workout',
    pros: ['Targeted mitochondrial nutrition profile', 'Convenient daily capsule format', 'Direct official manufacturer checkout'],
    cons: ['Requires consistent daily routine to evaluate', 'Review full label with a clinician if taking medications'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/HTSSBU9E.png',
    summary: 'Dietary supplement formulated to support mitochondrial function, daily cellular energy production, and resilience against everyday fatigue.',
    highlights: ['Focuses on cellular mitochondrial support', 'Designed for adults seeking steady daily energy', 'Official manufacturer page lists full supplement facts and guarantee terms'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Mitochondrial/Too-Tired-To-Enjoy-It/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'igenics-vision-review',
    name: 'iGenics',
    category: 'Brain, Vision & Balance',
    badge: 'AREDS-2 Focus',
    format: 'Capsules · Eye Health (55+)',
    formType: 'capsule',
    bestFor: 'Adults 55+ prioritizing nutritional eye and vision support',
    notFor: 'Users seeking prescription optical care or medical treatment',
    pros: ['Inspired by AREDS-2 nutritional research principles', 'Easy daily capsule format for mature adults', 'Direct vendor bundles and refund terms on official site'],
    cons: ['Not a substitute for regular eye exams', 'Verify full Supplement Facts panel before ordering'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_1742473/image/product/3XSZ013Y.png',
    summary: 'Eye health and vision support supplement inspired by AREDS-2 nutritional research, designed primarily for adults aged 55 and older.',
    highlights: ['Built around AREDS-2 nutritional principles', 'Targeted toward mature adults prioritizing visual clarity', 'Verify official bottle packages and return policy on the vendor page'],
    url: 'https://clearvisionbreakthrough.com/tsl.php#aff=EduardoRodrigues'
  },
  {
    slug: 'thyrafemme-balance-review',
    name: 'Thyrafemme Balance',
    category: 'Metabolic & Thyroid',
    badge: "Women's Support",
    format: 'Capsules · Thyroid & Energy',
    formType: 'capsule',
    bestFor: 'Women seeking daily nutritional support for thyroid balance and energy',
    notFor: 'Anyone replacing prescribed thyroid hormone therapy',
    pros: ['Formulated specifically for women’s wellness routines', 'Addresses energy, clarity, hair, and skin nutrition together', 'Direct official checkout'],
    cons: ['Always consult an endocrinologist if on thyroid medication', 'Check iodine or botanical sensitivities on the label'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_4869498/image/product/T8S6E10N.png',
    summary: 'Japanese-inspired daily supplement formulated for women seeking nutritional support for thyroid balance, energy, mental clarity, skin, and hair.',
    highlights: ["Tailored specifically for women's daily wellness", 'Addresses energy, brain fog, and hair/skin nutrition', 'Check official vendor page for complete ingredient label'],
    url: 'https://getthyrafemme.cc/dtc/#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-amino-formula-review',
    name: 'Advanced Amino Formula',
    category: 'Cellular & Energy',
    badge: '8 Essential Aminos',
    format: 'Tablets · Muscle & Recovery',
    formType: 'tablet',
    bestFor: 'Active adults and seniors supporting lean muscle and recovery',
    notFor: 'Users who dislike swallowing tablets and prefer shakes',
    pros: ['Contains all 8 essential amino acids in a balanced ratio', 'Popular alternative for low-calorie protein efficiency', 'Well-documented official manufacturer page'],
    cons: ['Tablet serving size may feel large for some users', 'Pair with adequate daily nutrition and movement'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/L69W6Z7Q.png',
    summary: 'Essential amino acid blend featuring all 8 essential amino acids designed to support lean muscle maintenance, strength, and post-activity recovery.',
    highlights: ['Contains all 8 essential amino acids in balanced ratio', 'Formulated for high protein utilization efficiency', 'Popular among active adults and seniors maintaining muscle mass'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'circo2-nitric-oxide-booster-review',
    name: 'CircO2 Nitric Oxide Booster',
    category: 'Cellular & Energy',
    badge: 'Dissolvable Lozenge',
    format: 'Lozenges · Nitric Oxide',
    formType: 'lozenge',
    bestFor: 'Adults preferring a dissolvable lozenge for nitric oxide and circulation support',
    notFor: 'Buyers who prefer tasteless swallowable capsules',
    pros: ['Dissolvable lozenge format avoids swallowing pills', 'Targeted at natural nitric oxide pathway and stamina', 'Clear usage directions on official manufacturer site'],
    cons: ['Discuss with a doctor if using blood-pressure medications', 'Flavor preference varies with lozenge supplements'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/H4VEJAAT.gif',
    summary: 'Natural nitric oxide boosting formula crafted to support healthy blood flow, circulation, stamina, and daily vitality.',
    highlights: ['Targeted at natural nitric oxide pathway support', 'Designed for healthy circulation and stamina', 'Full usage instructions available on the official website'],
    url: 'https://www.advancedbionutritionals.com/DS24/Nitric-Oxide-Supplements/Superhuman-At-70/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-memory-formula-review',
    name: 'Advanced Memory Formula',
    category: 'Brain, Vision & Balance',
    badge: 'Cognitive Support',
    format: 'Tablets · Memory & Focus',
    formType: 'tablet',
    bestFor: 'Adults seeking botanical nootropic support for recall and focus',
    notFor: 'Buyers looking for a single-ingredient capsule',
    pros: ['Combines Bacopa Monnieri, Ginkgo Biloba, and phosphatidylserine', 'Focused on everyday mental sharpness and recall', 'Direct manufacturer ordering and support'],
    cons: ['Multi-ingredient blend requires checking medication interactions', 'Tablet format rather than liquid or powder'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/Z7GY27KT.png',
    summary: 'Brain health supplement combining Bacopa Monnieri, Ginkgo Biloba, and phosphatidylserine to support memory recall, focus, and mental clarity.',
    highlights: ['Includes Bacopa Monnieri, Ginkgo Biloba, and phosphatidylserine', 'Designed for focus, recall, and everyday mental sharpness', 'Review official dosage and safety notes before use'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Memory/Nobel-Prize-Winning-Memory-Breakthroughs/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-collagen-plus-review',
    name: 'Advanced Collagen Plus',
    category: 'Nerve, Joint & Immunity',
    badge: 'Skin & Joints',
    format: 'Powder · Collagen Formula',
    formType: 'powder',
    bestFor: 'Adults supporting skin elasticity, hair, nails, and joint comfort',
    notFor: 'Strict vegans (confirm collagen source on the official label)',
    pros: ['Powder format mixes easily into morning beverages', 'Supports skin appearance and connective tissue wellness', 'Transparent manufacturer page'],
    cons: ['Requires mixing rather than grab-and-go capsules', 'Check allergen and source notes on official label'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/KMVR2X92.gif',
    summary: 'Collagen supplement designed to nourish skin elasticity, hair, nails, joint comfort, and connective tissue wellness.',
    highlights: ['Supports skin appearance, hair, and joint comfort', 'Easy to integrate into a daily morning routine', 'Confirm serving size and ingredient profile on the official page'],
    url: 'https://www.advancedbionutritionals.com/DS24/Collagen/This-Simple-10-Second-Kitchen-Test/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'nerve-fresh-review',
    name: 'Nerve Fresh',
    category: 'Nerve, Joint & Immunity',
    badge: 'Nerve Comfort',
    format: 'Capsules · Nerve Health',
    formType: 'capsule',
    bestFor: 'Adults seeking botanical support for peripheral nerve comfort',
    notFor: 'Anyone needing clinical neurological diagnosis or prescription treatment',
    pros: ['Plant-based capsule formulation for everyday nerve comfort', 'Direct vendor checkout with published guarantee terms', 'Simple daily capsule schedule'],
    cons: ['Consult a clinician if taking prescription nerve medications', 'Individual response varies across botanical blends'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_907908/image/product/ILRWNJMV.png',
    summary: 'Botanical dietary supplement created to support peripheral nerve comfort, calmness, and everyday mobility.',
    highlights: ['Focused on nerve comfort and daily relaxation', 'Plant-based formulation sold directly via official portal', 'Consult a clinician if taking prescription nerve medications'],
    url: 'https://secure.nervefresh.com/index-nf-ds#aff=EduardoRodrigues'
  },
  {
    slug: 'vertigenics-balance-review',
    name: 'Vertigenics',
    category: 'Brain, Vision & Balance',
    badge: 'Balance Support',
    format: 'Capsules · Equilibrium',
    formType: 'capsule',
    bestFor: 'Adults looking for nutritional support for inner balance and steadiness',
    notFor: 'Acute vertigo symptoms requiring immediate medical evaluation',
    pros: ['Targeted daily formula for equilibrium and cognitive confidence', 'Direct-to-consumer bundles via official site', 'Straightforward capsule dosing'],
    cons: ['Persistent dizziness should always be evaluated by a physician', 'Check complete ingredient list on official page'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_3726033/image/product/38BSEMJ3.png',
    summary: 'Daily nutritional formula designed to support inner balance, steadiness, and everyday cognitive confidence.',
    highlights: ['Created for adults looking for daily balance support', 'Direct-to-consumer bundles via official website', 'Check label and contraindications on vendor site'],
    url: 'https://getmyvertigenics24.com/text.php#aff=EduardoRodrigues'
  },
  {
    slug: 'tonicgreens-immunity-review',
    name: 'TonicGreens',
    category: 'Nerve, Joint & Immunity',
    badge: 'Immune Shake',
    format: 'Powder · Antioxidant Blend',
    formType: 'powder',
    bestFor: 'Users who prefer a scoop-and-mix antioxidant green drink over pills',
    notFor: 'Travelers who prefer compact pre-measured capsules',
    pros: ['Convenient daily antioxidant shake format', 'Combines phytonutrients and botanical extracts', 'Easy alternative for people avoiding capsules'],
    cons: ['Green powder taste is subjective', 'Check full Supplement Facts on the vendor page'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2388327/image/product/WR782KJI.png',
    summary: 'Ready-to-mix antioxidant green powder formula combining phytonutrients and botanicals to support immune system resilience.',
    highlights: ['Convenient scoop-and-mix daily antioxidant shake', 'Combines botanical extracts and immune-supporting nutrients', 'Review full ingredient panel on the official order page'],
    url: 'https://tonicgreens.cc/vsl1/#aff=EduardoRodrigues'
  },
  {
    slug: 'moringa-leaf-capsules-review',
    name: 'Moringa Leaf Capsules',
    category: 'Nerve, Joint & Immunity',
    badge: 'US GMP Made',
    format: 'Veggie Capsules · Superfood',
    formType: 'capsule',
    bestFor: 'Buyers wanting a clean single-ingredient Moringa oleifera veggie capsule',
    notFor: 'Users seeking a complex multi-botanical blend',
    pros: ['100% pure Moringa oleifera leaf in veggie capsules', 'Manufactured in a US GMP-registered facility', 'Simple single-ingredient transparency'],
    cons: ['Single-ingredient profile rather than a broad multi-nutrient blend', 'Verify serving size on the official bottle label'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_2246005/image/product/5FKOSIVJ.png',
    summary: 'Pure Moringa oleifera leaf vegetable capsules manufactured in the United States in a GMP-registered facility for daily green superfood nutrition.',
    highlights: ['100% pure Moringa oleifera leaf in veggie capsules', 'Manufactured in a US GMP-compliant facility', 'Simple single-ingredient botanical superfood profile'],
    url: 'https://moringa-by-fernwyn.com/#aff=EduardoRodrigues'
  },
  {
    slug: 'keyslim-drops-review',
    name: 'Keyslim Drops',
    category: 'Metabolic & Thyroid',
    badge: 'Liquid Format',
    format: 'Liquid Drops · Metabolic',
    formType: 'liquid',
    bestFor: 'Adults preferring liquid drops to complement diet and active routines',
    notFor: 'Buyers expecting results without nutrition and lifestyle habits',
    pros: ['Liquid dropper format avoids swallowing pills', 'Easy to adjust into a daily routine', 'Direct official checkout'],
    cons: ['Best used alongside balanced diet and physical activity', 'Check ingredient label and refund terms on official site'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_3328630/image/product/ANFZS5P1.png',
    summary: 'Liquid drop supplement formulated to complement a balanced diet and active routine for metabolic and weight management support.',
    highlights: ['Liquid dropper format for easy daily dosing', 'Designed to pair with healthy nutrition and activity', 'Check official vendor page for usage directions and pricing'],
    url: 'https://getkeyslimdrops.cc/vsl1/#aff=EduardoRodrigues'
  },
  {
    slug: 'alpha-drive-24-review',
    name: 'Alpha Drive 24',
    category: "Men's Vitality",
    badge: "Men's Energy",
    format: "Capsules · Men's Energy",
    formType: 'capsule',
    bestFor: 'Adult men seeking daily energy, drive, and stamina support',
    notFor: 'Anyone under 18 or replacing medical hormone evaluation',
    pros: ["Formulated specifically for adult men's vitality", 'Convenient daily capsule schedule', 'Direct manufacturer website checkout'],
    cons: ['Verify complete label and contraindications before use', 'Consistency matters over several weeks'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_3603439/image/product/BNIHEUF3.png',
    summary: "Men's vitality supplement formulated to support daily drive, stamina, energy levels, and physical confidence.",
    highlights: ["Formulated specifically for adult men's vitality", 'Supports daily stamina and energy routines', 'Available directly through the official website'],
    url: 'https://alphadrive24.com/landing-page--v2#aff=EduardoRodrigues'
  },
  {
    slug: 'goliath-xl-10-review',
    name: 'Goliath XL 10',
    category: "Men's Vitality",
    badge: "Men's Formula",
    format: 'Capsules · Performance',
    formType: 'capsule',
    bestFor: 'Adult men prioritizing botanical circulation and vigor support',
    notFor: 'Individuals taking nitrates or blood-pressure drugs without physician clearance',
    pros: ['Botanical blend tailored for adult male stamina', 'Direct official site with customer support', 'Simple capsule format'],
    cons: ['Consult a physician if on cardiovascular medications', 'Confirm full Supplement Facts on official page'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_4038747/image/product/VK5DCQEA.png',
    summary: "Natural men's vitality and performance supplement crafted for daily vigor, circulation support, and stamina.",
    highlights: ['Botanical blend tailored for adult men', 'Focused on stamina and everyday vitality', 'Verify ingredients and guarantee on the official page'],
    url: 'https://getgoliathxl10.com/read#aff=EduardoRodrigues'
  },
  {
    slug: 'prime-perform-supplement-review',
    name: 'Prime Perform Supplement',
    category: "Men's Vitality",
    badge: 'Vitality Support',
    format: "Capsules · Men's Wellness",
    formType: 'capsule',
    bestFor: 'Adult men looking for a straightforward daily wellness capsule',
    notFor: 'Buyers seeking powder shakes or liquid drops',
    pros: ['Simple daily capsule routine for male wellness', 'Direct manufacturer checkout and support', 'Clear official website presentation'],
    cons: ['Verify exact serving size and return policy before buying', 'Informational overview only — consult a doctor if unsure'],
    image: 'https://www.digistore24-app.com/pb/img/merchant_3470493/image/product/IKKHVZ94.png',
    summary: "Natural dietary supplement designed to support men's energy, performance, and overall wellness.",
    highlights: ['Daily capsule routine for adult male vitality', 'Direct manufacturer checkout and customer support', 'Review full supplement facts on the vendor page'],
    url: 'https://primeperformpro.com/welcome/#aff=EduardoRodrigues'
  }
];

const COMPARISONS = [
  ['advanced-mitochondrial-formula-review', 'circo2-nitric-oxide-booster-review'],
  ['advanced-mitochondrial-formula-review', 'advanced-amino-formula-review'],
  ['igenics-vision-review', 'advanced-memory-formula-review'],
  ['advanced-memory-formula-review', 'vertigenics-balance-review'],
  ['thyrafemme-balance-review', 'keyslim-drops-review'],
  ['tonicgreens-immunity-review', 'moringa-leaf-capsules-review'],
  ['advanced-collagen-plus-review', 'nerve-fresh-review'],
  ['alpha-drive-24-review', 'goliath-xl-10-review']
].map(([slugA, slugB]) => {
  const a = PRODUCTS.find((p) => p.slug === slugA);
  const b = PRODUCTS.find((p) => p.slug === slugB);
  return { slug: `compare-${slugA.replace(/-review$/, '')}-vs-${slugB.replace(/-review$/, '')}`, a, b };
}).filter((c) => c.a && c.b);

const UPDATED_AT = new Date().toISOString().split('T')[0];
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const extraArticles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];

const cssVars = `:root{
  --color-primary:${THEME.colors.primary};
  --color-primary-dark:${THEME.colors.primaryDark};
  --color-secondary:${THEME.colors.secondary};
  --color-accent:${THEME.colors.accent};
  --color-background:${THEME.colors.background};
  --color-surface:${THEME.colors.surface};
  --color-text:${THEME.colors.text};
  --color-muted:${THEME.colors.muted};
  --color-border:${THEME.colors.border};
  --color-success:${THEME.colors.success};
  --color-highlight:${THEME.colors.highlight};
}`;

const layout = (title, desc, canonical, bodyHtml, extraSchema = '', stickyBar = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="website" />
  <meta name="p:domain_verify" content="a6828acd65335c6022b7104037225c99" />
  <meta name="google-site-verification" content="ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E" />
  <meta name="msvalidate.01" content="088DE7E39F115B8D192E6809D85F0D91" />
  <link rel="canonical" href="${THEME.siteUrl}${canonical === '/' ? '/' : canonical.replace(/\.html$/, '')}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.svg">
  <link rel="alternate" type="application/rss+xml" title="${esc(THEME.siteName)} RSS" href="${THEME.siteUrl}/rss.xml" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: THEME.siteName,
    url: THEME.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${THEME.siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  })}</script>
  ${extraSchema}
  <style>
    ${cssVars}
    body { background:var(--color-background); color:var(--color-text); font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }
    .btn-primary { background:var(--color-primary); color:#fff; transition:background .2s,transform .2s; }
    .btn-primary:hover { background:var(--color-primary-dark); transform:translateY(-1px); }
    .cat-pill.active { background:var(--color-primary); color:#fff; border-color:var(--color-primary); }
  </style>
  <script async src="https://www.googletagmanager.com/gtag/js?id=${THEME.ga4Id}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${THEME.ga4Id}');</script>
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body class="antialiased ${stickyBar ? 'pb-20 md:pb-0' : ''}">
  <div id="ux-read-bar" aria-hidden="true"></div>
  <header class="sticky top-0 z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="/" class="font-extrabold text-xl tracking-tight text-[var(--color-primary)]">🔬 ${esc(THEME.siteName)}</a>
      <nav class="flex items-center gap-4 text-xs font-semibold text-[var(--color-muted)]">
        <a href="/#finder" class="hover:text-[var(--color-primary)]">Formula Finder</a>
        <a href="/#comparisons" class="hover:text-[var(--color-primary)]">Vs Comparisons</a>
        <a href="/#matrix" class="hover:text-[var(--color-primary)]">Spec Table</a>
        <a href="/#guides" class="hover:text-[var(--color-primary)]">Guides</a>
      </nav>
    </div>
    <div class="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div class="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto text-xs font-semibold">
        ${CATEGORIES.map((c, i) => `<button onclick="filterCat('${esc(c).replace(/'/g, "\\'")}', this)" class="cat-pill ${i === 0 ? 'active' : ''} whitespace-nowrap px-3 py-1.5 rounded-full border border-[var(--color-border)]">${esc(c)}</button>`).join('')}
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 py-6">${bodyHtml}</main>
  ${stickyBar}

  <footer class="bg-[var(--color-surface)] border-t border-[var(--color-border)] mt-12 py-10 text-xs text-[var(--color-muted)]">
    <div class="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-8">
      <div>
        <strong class="text-sm text-[var(--color-text)]">${esc(THEME.siteName)}</strong>
        <p class="mt-2 leading-relaxed">${esc(THEME.tagline)}. Informational content only — statements have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Categories</strong>
        <ul class="mt-2 space-y-1">${CATEGORIES.slice(1).map((c) => `<li><a href="/#catalog" class="hover:text-[var(--color-primary)]">${esc(c)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Transparency &amp; Legal</strong>
        <ul class="mt-2 space-y-1">
          <li><a href="/disclosure">Affiliate Disclosure</a></li>
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <li><a href="/rss.xml">RSS Feed</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-[var(--color-border)] text-center">© ${new Date().getFullYear()} ${esc(THEME.siteName)} · Independent Supplement Spec Hub · Updated ${UPDATED_AT}</div>
  </footer>

  <script>
    let activeCat = 'All';
    function filterCat(c, btn) {
      activeCat = c;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      if (btn) btn.classList.add('active');
      applyFilters();
    }
    function applyFilters() {
      const q = (document.getElementById('searchBox')?.value || '').toLowerCase();
      document.querySelectorAll('.prod-card').forEach(card => {
        const okC = activeCat === 'All' || card.dataset.cat === activeCat;
        const okQ = !q || card.dataset.name.includes(q);
        card.style.display = okC && okQ ? '' : 'none';
      });
    }
    document.getElementById('searchBox')?.addEventListener('input', applyFilters);
  </script>

<style id="ux-perf-styles">
@view-transition{navigation:auto}
html{scroll-behavior:smooth}
#ux-read-bar{position:fixed;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#16a34a,#f59e0b);transform-origin:0 50%;transform:scaleX(0);will-change:transform;z-index:9999;pointer-events:none}
.btn,.cta-btn,a.btn{transition:transform .18s cubic-bezier(0.165,0.84,0.44,1),opacity .18s cubic-bezier(0.165,0.84,0.44,1)}
.btn:active,.cta-btn:active{transform:scale(0.98) !important}
#ux-top-btn{position:fixed;right:16px;bottom:74px;width:40px;height:40px;border-radius:999px;border:2px solid #fff;background:#0f172a;color:#fff;font-size:1.05rem;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.22);opacity:0;transform:translateY(10px);pointer-events:none;z-index:990;transition:transform .2s cubic-bezier(0.165,0.84,0.44,1),opacity .2s cubic-bezier(0.165,0.84,0.44,1)}
#ux-top-btn.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}}
</style>
<button type="button" id="ux-top-btn" aria-label="Back to top" title="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">&uarr;</button>
<script>
(function(){
  var rb=document.getElementById('ux-read-bar'),tb=document.getElementById('ux-top-btn'),tk=false;
  function onScroll(){
    var sy=window.scrollY||window.pageYOffset||0;
    var mx=Math.max(1,(document.documentElement.scrollHeight||1)-window.innerHeight);
    if(rb) rb.style.transform='scaleX('+Math.min(1,Math.max(0,sy/mx)).toFixed(4)+')';
    if(tb){if(sy>460)tb.classList.add('is-visible');else tb.classList.remove('is-visible');}
    tk=false;
  }
  window.addEventListener('scroll',function(){if(!tk){tk=true;window.requestAnimationFrame(onScroll);}},{passive:true});
  var pf={};
  function pre(a){
    if(!a||!a.href||a.origin!==window.location.origin||a.pathname===window.location.pathname||pf[a.href])return;
    pf[a.href]=1;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l);
  }
  document.addEventListener('pointerenter',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},true);
  document.addEventListener('touchstart',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},{passive:true});
})();
</script>
</body>
</html>`;

const finderScript = `<script>
  const FINDER_DATA = ${JSON.stringify(PRODUCTS.map((p) => ({
    slug: p.slug, name: p.name, category: p.category, badge: p.badge, format: p.format, formType: p.formType, bestFor: p.bestFor, url: p.url
  })))};
  function runFinder() {
    const goal = document.getElementById('fGoal')?.value || 'All';
    const form = document.getElementById('fForm')?.value || 'all';
    let matches = FINDER_DATA.filter(p => (goal === 'All' || p.category === goal) && (form === 'all' || p.formType === form));
    if (!matches.length) matches = FINDER_DATA.filter(p => goal === 'All' || p.category === goal);
    const out = document.getElementById('finderResults');
    if (!out) return;
    out.innerHTML = matches.slice(0, 3).map(p => '<div class="bg-white border border-[var(--color-border)] rounded-xl p-4 flex flex-col justify-between"><div><span class="text-[11px] font-bold uppercase text-[var(--color-primary)]">' + p.badge + ' · ' + p.format + '</span><h3 class="font-bold text-sm mt-1">' + p.name + '</h3><p class="text-xs text-slate-600 mt-1">' + p.bestFor + '</p></div><div class="mt-3 flex gap-2"><a href="/' + p.slug + '" class="flex-1 text-center text-xs font-semibold border border-[var(--color-border)] py-1.5 rounded-lg hover:bg-slate-50">Review</a><a href="' + p.url + '" rel="nofollow sponsored" target="_blank" class="flex-1 text-center text-xs font-semibold btn-primary py-1.5 rounded-lg">Official Site →</a></div></div>').join('');
  }
  document.addEventListener('DOMContentLoaded', runFinder);
</script>`;

const guidesSection = extraArticles.length ? `
  <section id="guides" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-accent)] pl-3">Editorial Buying Guides &amp; Supplement Research</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${extraArticles.slice(0, 9).map((a) => `
      <a href="/${esc(a.slug)}" class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 shadow-sm hover:border-[var(--color-primary)] transition flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase text-[var(--color-accent)]">Buying Guide · ${esc(a.publishedAt)}</span>
          <h3 class="text-base font-bold mt-1 mb-2 text-[var(--color-text)]">${esc(a.title)}</h3>
          <p class="text-xs text-[var(--color-muted)] leading-relaxed">${esc(a.description)}</p>
        </div>
        <span class="mt-4 text-xs font-bold text-[var(--color-primary)]">Read full guide →</span>
      </a>`).join('')}
    </div>
  </section>` : '';

// VARIANT B: Versus Spec Hub (Search-First Centered Hero -> Finder -> Head-to-Head Strip -> Spec Matrix -> Catalog)
const homeHtml = `
  <section class="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 mb-8 text-center shadow-md">
    <span class="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">2026 Supplement Spec &amp; Comparison Hub · ${PRODUCTS.length} Verified Formulas</span>
    <h1 class="text-3xl sm:text-5xl font-extrabold max-w-3xl mx-auto leading-tight mb-4">Compare US Dietary Supplements Side by Side</h1>
    <p class="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-6">Structured ingredient overviews, format comparisons, and direct official manufacturer links — zero invented ratings or clinical claims.</p>
    <div class="max-w-xl mx-auto">
      <input id="searchBox" type="search" placeholder="Search formulas, ingredients, capsules, powders, drops..." class="w-full px-5 py-3.5 text-sm text-slate-900 rounded-full bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-400" />
    </div>
  </section>

  <section id="finder" class="mb-10 bg-[var(--color-highlight)] border border-teal-200 rounded-2xl p-6">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
      <div>
        <h2 class="text-lg font-extrabold text-[var(--color-primary-dark)]">Interactive Supplement Goal &amp; Format Finder</h2>
        <p class="text-xs text-slate-600">Filter by wellness category and preferred delivery format (capsules, tablets, powder, lozenge, or drops).</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <select id="fGoal" onchange="runFinder()" class="text-xs font-semibold bg-white border border-[var(--color-border)] rounded-lg px-3 py-2">
          <option value="All">All Wellness Categories</option>
          ${CATEGORIES.slice(1).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
        </select>
        <select id="fForm" onchange="runFinder()" class="text-xs font-semibold bg-white border border-[var(--color-border)] rounded-lg px-3 py-2">
          <option value="all">Any Format</option>
          <option value="capsule">Capsules</option>
          <option value="tablet">Tablets</option>
          <option value="powder">Powder Shake</option>
          <option value="lozenge">Dissolvable Lozenge</option>
          <option value="liquid">Liquid Drops</option>
        </select>
      </div>
    </div>
    <div id="finderResults" class="grid sm:grid-cols-3 gap-4"></div>
  </section>

  <section id="comparisons" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-accent)] pl-3">Popular Head-to-Head Comparisons (${COMPARISONS.length} Matchups)</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${COMPARISONS.map((c) => `
      <a href="/${c.slug}" class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 shadow-sm hover:border-[var(--color-primary)] transition flex flex-col justify-between">
        <div>
          <span class="text-[10px] font-extrabold uppercase text-[var(--color-accent)]">Versus · ${esc(c.a.category)}</span>
          <h3 class="text-sm font-bold mt-1 text-[var(--color-text)]">${esc(c.a.name)} <span class="text-[var(--color-primary)]">vs</span> ${esc(c.b.name)}</h3>
        </div>
        <span class="mt-3 text-xs font-bold text-[var(--color-primary)]">View spec comparison →</span>
      </a>`).join('')}
    </div>
  </section>

  <section id="matrix" class="mb-10 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden">
    <div class="p-5 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-xl font-extrabold">Quick Format &amp; Use-Case Matrix (Top 6 Formulas)</h2>
        <p class="text-xs text-[var(--color-muted)]">Factual format overview only. Verify Supplement Facts and current pricing directly on the official vendor site.</p>
      </div>
      <span class="text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-highlight)] px-3 py-1 rounded-full">Updated ${UPDATED_AT}</span>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase text-[var(--color-muted)] border-b border-[var(--color-border)]">
          <tr>
            <th class="py-3 px-4">Formula</th>
            <th class="py-3 px-4">Focus Badge</th>
            <th class="py-3 px-4">Format</th>
            <th class="py-3 px-4">Best For</th>
            <th class="py-3 px-4 text-right">Official</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--color-border)]">
          ${PRODUCTS.slice(0, 6).map((p) => `
          <tr class="hover:bg-slate-50/70">
            <td class="py-3 px-4 font-bold"><a href="/${p.slug}" class="hover:text-[var(--color-primary)]">${esc(p.name)}</a></td>
            <td class="py-3 px-4"><span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-2.5 py-1 rounded-full">${esc(p.badge)}</span></td>
            <td class="py-3 px-4 text-xs text-[var(--color-muted)]">${esc(p.format)}</td>
            <td class="py-3 px-4 text-xs text-slate-700 max-w-xs">${esc(p.bestFor)}</td>
            <td class="py-3 px-4 text-right whitespace-nowrap">
              <a href="/${p.slug}" class="text-xs font-semibold text-[var(--color-primary)] hover:underline mr-3">Review</a>
              <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-3 py-1.5 rounded-lg inline-block">Official Site →</a>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>

  <section id="catalog" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-primary)] pl-3">All Supplement Reviews (${PRODUCTS.length} Verified Formulas)</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${PRODUCTS.map((p) => `
      <article class="prod-card bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between" data-cat="${esc(p.category)}" data-name="${esc((p.name + ' ' + p.category + ' ' + p.format + ' ' + p.summary).toLowerCase())}">
        <div>
          <div class="h-48 overflow-hidden relative bg-white p-4 flex items-center justify-center border-b border-[var(--color-border)]">
            <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="w-full h-full object-contain" />
            <span class="absolute top-3 left-3 bg-[var(--color-primary)] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">${esc(p.badge)}</span>
          </div>
          <div class="p-5">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(p.category)} · ${esc(p.format)}</div>
            <h3 class="text-lg font-bold mb-2">${esc(p.name)}</h3>
            <p class="text-sm text-[var(--color-muted)] leading-relaxed">${esc(p.summary)}</p>
          </div>
        </div>
        <div class="px-5 pb-5 flex gap-2">
          <a href="/${p.slug}" class="flex-1 text-center border border-[var(--color-border)] text-sm font-semibold py-2 rounded-lg hover:bg-slate-50">Read Review</a>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="flex-1 text-center btn-primary text-sm font-semibold py-2 rounded-lg">Official Site →</a>
        </div>
      </article>`).join('')}
    </div>
  </section>
  ${guidesSection}
  ${finderScript}`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${THEME.siteName} — US Supplement Reviews & Comparisons (${new Date().getFullYear()})`, THEME.tagline, '/', homeHtml));

for (const p of PRODUCTS) {
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const prodComparisons = COMPARISONS.filter((c) => c.a.slug === p.slug || c.b.slug === p.slug);
  const schema = `<script type="application/ld+json">${JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'Product', name: p.name, category: p.category, image: p.image, description: p.summary },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${THEME.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: p.category, item: `${THEME.siteUrl}/#catalog` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${THEME.siteUrl}/${p.slug}` }
    ]},
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `What is ${p.name} formulated for?`, acceptedAnswer: { '@type': 'Answer', text: p.summary } },
      { '@type': 'Question', name: `Where can I check current pricing, ingredients, and refund terms for ${p.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Always check the official manufacturer page linked on this review for up-to-date supplement facts, bundle options, and return guarantees.` } },
      { '@type': 'Question', name: `Should I talk to a doctor before taking ${p.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Yes. Dietary supplements are not intended to diagnose, treat, cure, or prevent any disease. Always consult a qualified healthcare professional before starting any new supplement.` } }
    ]}
  ])}</script>`;

  const stickyBar = `<div class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[var(--color-border)] px-4 py-3 shadow-lg flex items-center justify-between gap-3">
    <div class="min-w-0">
      <div class="text-[10px] font-bold uppercase text-[var(--color-primary)]">${esc(p.badge)}</div>
      <div class="text-xs font-extrabold truncate">${esc(p.name)}</div>
    </div>
    <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2.5 rounded-lg shrink-0">Official Site →</a>
  </div>`;

  const detailHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <span>${esc(p.category)}</span> › <strong>${esc(p.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <div class="grid md:grid-cols-2 gap-8 items-center mb-8">
        <div class="bg-white border border-[var(--color-border)] rounded-xl p-6 flex items-center justify-center h-64">
          <img src="${p.image}" alt="${esc(p.name)}" class="max-h-56 object-contain" />
        </div>
        <div>
          <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">${esc(p.badge)} · ${esc(p.format)}</span>
          <h1 class="text-3xl font-extrabold mb-3">${esc(p.name)} Review (${new Date().getFullYear()})</h1>
          <p class="text-sm text-[var(--color-muted)] mb-5 leading-relaxed">${esc(p.summary)}</p>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="inline-block btn-primary font-bold px-6 py-3 rounded-lg">Visit Official Manufacturer Page →</a>
          <p class="text-[11px] text-slate-400 mt-2">Affiliate link: we may earn a commission at no extra cost to you.</p>
        </div>
      </div>

      <section class="mb-8 bg-[var(--color-highlight)] border border-teal-200 rounded-xl p-5">
        <h2 class="text-base font-extrabold text-[var(--color-primary-dark)] mb-2">Quick Editorial Verdict</h2>
        <div class="grid sm:grid-cols-3 gap-4 text-xs text-slate-700">
          <div><strong class="block text-slate-900 mb-1">Best For</strong>${esc(p.bestFor)}</div>
          <div><strong class="block text-slate-900 mb-1">Not Ideal For</strong>${esc(p.notFor)}</div>
          <div><strong class="block text-slate-900 mb-1">Verified Format</strong>${esc(p.format)}</div>
        </div>
      </section>

      <section class="mb-8 grid sm:grid-cols-2 gap-5">
        <div class="border border-teal-200 bg-teal-50/40 rounded-xl p-5">
          <h2 class="text-base font-bold text-teal-900 mb-3">Key Strengths (Pros)</h2>
          <ul class="space-y-2 text-sm text-slate-700">${p.pros.map((x) => `<li class="flex gap-2"><span class="text-teal-700 font-bold">✓</span><span>${esc(x)}</span></li>`).join('')}</ul>
        </div>
        <div class="border border-amber-200 bg-amber-50/40 rounded-xl p-5">
          <h2 class="text-base font-bold text-amber-900 mb-3">Considerations (Trade-Offs)</h2>
          <ul class="space-y-2 text-sm text-slate-700">${p.cons.map((x) => `<li class="flex gap-2"><span class="text-amber-700 font-bold">•</span><span>${esc(x)}</span></li>`).join('')}</ul>
        </div>
      </section>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Verified Product Specifications</h2>
        <div class="overflow-hidden border border-[var(--color-border)] rounded-xl">
          <table class="w-full text-sm">
            <tbody class="divide-y divide-[var(--color-border)]">
              <tr><th class="bg-slate-50 text-left py-2.5 px-4 w-44 text-xs uppercase text-[var(--color-muted)]">Formula Name</th><td class="py-2.5 px-4 font-semibold">${esc(p.name)}</td></tr>
              <tr><th class="bg-slate-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Category</th><td class="py-2.5 px-4">${esc(p.category)}</td></tr>
              <tr><th class="bg-slate-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Format</th><td class="py-2.5 px-4">${esc(p.format)}</td></tr>
              <tr><th class="bg-slate-50 text-left py-2.5 px-4 text-xs uppercase text-[var(--color-muted)]">Official Label</th><td class="py-2.5 px-4"><a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="text-[var(--color-primary)] font-semibold hover:underline">Verify Supplement Facts &amp; current pricing on official site →</a></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      ${prodComparisons.length ? `
      <section class="mb-8 bg-slate-50 border border-[var(--color-border)] rounded-xl p-5">
        <h2 class="text-base font-bold mb-3">Compare ${esc(p.name)} Side by Side</h2>
        <div class="flex flex-wrap gap-2">
          ${prodComparisons.map((c) => `<a href="/${c.slug}" class="text-xs font-bold bg-white border border-[var(--color-border)] px-3 py-2 rounded-lg hover:border-[var(--color-primary)] text-[var(--color-primary)]">${esc(c.a.name)} vs ${esc(c.b.name)} →</a>`).join('')}
        </div>
      </section>` : ''}

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Frequently Asked Questions</h2>
        <div class="space-y-3 text-sm">
          <details class="border border-[var(--color-border)] rounded-lg p-4" open>
            <summary class="font-bold cursor-pointer">What is ${esc(p.name)} formulated for?</summary>
            <p class="mt-2 text-slate-600">${esc(p.summary)}</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Where can I verify ingredients and current pricing?</summary>
            <p class="mt-2 text-slate-600">Pricing, multi-bottle packages, and ingredient labels can change over time. Always verify the latest details directly on the official manufacturer page linked above.</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Is this medical advice?</summary>
            <p class="mt-2 text-slate-600">No. Statements regarding dietary supplements have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
          </details>
        </div>
      </section>

      ${related.length ? `
      <section class="pt-6 border-t border-[var(--color-border)]">
        <h2 class="text-lg font-bold mb-4">More Formulas in ${esc(p.category)}</h2>
        <div class="grid sm:grid-cols-3 gap-4">
          ${related.map((r) => `
          <a href="/${r.slug}" class="border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-primary)] transition">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(r.badge)}</div>
            <div class="font-bold text-sm mb-1">${esc(r.name)}</div>
            <div class="text-xs text-slate-500">Read review →</div>
          </a>`).join('')}
        </div>
      </section>` : ''}
    </article>`;

  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} Review (${new Date().getFullYear()}) — Overview & Official Info | ${THEME.siteName}`, p.summary, `/${p.slug}.html`, detailHtml, schema, stickyBar));
}

for (const c of COMPARISONS) {
  const { a, b } = c;
  const title = `${a.name} vs ${b.name} (${new Date().getFullYear()}) — Side-by-Side Comparison`;
  const desc = `Compare ${a.name} (${a.format}) vs ${b.name} (${b.format}): format, wellness focus, pros, considerations, and official manufacturer links.`;
  const schema = `<script type="application/ld+json">${JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${THEME.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Comparisons', item: `${THEME.siteUrl}/#comparisons` },
      { '@type': 'ListItem', position: 3, name: `${a.name} vs ${b.name}`, item: `${THEME.siteUrl}/${c.slug}` }
    ]},
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `How do ${a.name} and ${b.name} differ?`, acceptedAnswer: { '@type': 'Answer', text: `${a.name} (${a.format}) is designed for ${a.bestFor.toLowerCase()}, while ${b.name} (${b.format}) is designed for ${b.bestFor.toLowerCase()}.` } },
      { '@type': 'Question', name: `Where can I verify Supplement Facts for both formulas?`, acceptedAnswer: { '@type': 'Answer', text: `Check the official manufacturer pages linked in the table above for full Supplement Facts panels and return policies.` } }
    ]}
  ])}</script>`;

  const vsHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#comparisons" class="hover:text-[var(--color-primary)]">Comparisons</a> › <strong>${esc(a.name)} vs ${esc(b.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">Side-by-Side Spec Comparison · ${esc(a.category)}</span>
      <h1 class="text-2xl sm:text-3xl font-extrabold mb-3">${esc(a.name)} vs ${esc(b.name)} (${new Date().getFullYear()})</h1>
      <p class="text-sm text-[var(--color-muted)] mb-6 leading-relaxed">Informational comparison of <strong>${esc(a.name)}</strong> and <strong>${esc(b.name)}</strong> based on format, intended wellness focus, and practical trade-offs.</p>
      <div class="overflow-x-auto border border-[var(--color-border)] rounded-xl mb-8">
        <table class="w-full text-sm text-left">
          <thead class="bg-slate-50 border-b border-[var(--color-border)]">
            <tr><th class="py-3 px-4 text-xs uppercase text-[var(--color-muted)] w-36">Attribute</th><th class="py-3 px-4 font-bold">${esc(a.name)}</th><th class="py-3 px-4 font-bold">${esc(b.name)}</th></tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border)]">
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Preview</th><td class="py-3 px-4"><img src="${a.image}" alt="${esc(a.name)}" class="h-24 object-contain" /></td><td class="py-3 px-4"><img src="${b.image}" alt="${esc(b.name)}" class="h-24 object-contain" /></td></tr>
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Focus</th><td class="py-3 px-4 font-semibold text-[var(--color-primary)]">${esc(a.badge)}</td><td class="py-3 px-4 font-semibold text-[var(--color-primary)]">${esc(b.badge)}</td></tr>
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Format</th><td class="py-3 px-4">${esc(a.format)}</td><td class="py-3 px-4">${esc(b.format)}</td></tr>
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Best For</th><td class="py-3 px-4">${esc(a.bestFor)}</td><td class="py-3 px-4">${esc(b.bestFor)}</td></tr>
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Consideration</th><td class="py-3 px-4 text-slate-600">${esc(a.cons[0])}</td><td class="py-3 px-4 text-slate-600">${esc(b.cons[0])}</td></tr>
            <tr><th class="py-3 px-4 bg-slate-50 text-xs uppercase text-[var(--color-muted)]">Official Site</th><td class="py-3 px-4"><a href="${esc(a.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2 rounded-lg inline-block">Visit ${esc(a.name)} →</a></td><td class="py-3 px-4"><a href="${esc(b.url)}" rel="nofollow sponsored" target="_blank" class="btn-primary text-xs font-bold px-4 py-2 rounded-lg inline-block">Visit ${esc(b.name)} →</a></td></tr>
          </tbody>
        </table>
      </div>
      <div class="grid sm:grid-cols-2 gap-5">
        <div class="border border-[var(--color-border)] rounded-xl p-5"><h2 class="text-base font-bold mb-2">Consider ${esc(a.name)} if...</h2><ul class="list-disc pl-5 space-y-1.5 text-sm text-slate-700">${a.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a href="/${a.slug}" class="inline-block mt-4 text-xs font-bold text-[var(--color-primary)] hover:underline">Read full review →</a></div>
        <div class="border border-[var(--color-border)] rounded-xl p-5"><h2 class="text-base font-bold mb-2">Consider ${esc(b.name)} if...</h2><ul class="list-disc pl-5 space-y-1.5 text-sm text-slate-700">${b.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a href="/${b.slug}" class="inline-block mt-4 text-xs font-bold text-[var(--color-primary)] hover:underline">Read full review →</a></div>
      </div>
    </article>`;

  fs.writeFileSync(path.join(outDir, `${c.slug}.html`), layout(`${title} | ${THEME.siteName}`, desc, `/${c.slug}.html`, vsHtml, schema));
}

for (const a of extraArticles) {
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${THEME.siteName}`, a.description, `/${a.slug}.html`, `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#guides" class="hover:text-[var(--color-primary)]">Buying Guides</a> › <strong>${esc(a.title)}</strong></nav>
    <article class="bg-white border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
      <h1 class="text-3xl font-extrabold mb-3">${esc(a.title)}</h1>
      <p class="text-xs text-slate-400 mb-6">Published ${esc(a.publishedAt)} · Editorial Guide</p>
      <div class="space-y-4 text-slate-700 leading-relaxed">${a.html}</div>
      <div class="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap gap-3">
        <a href="/#matrix" class="inline-block btn-primary font-bold px-5 py-2.5 rounded-lg text-sm">View Supplement Comparison Matrix →</a>
        <a href="/#comparisons" class="inline-block border border-[var(--color-border)] font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-slate-50">Browse Head-to-Head Matchups</a>
      </div>
    </article>`));
}

fs.writeFileSync(path.join(outDir, 'disclosure.html'), layout(`Affiliate Disclosure | ${THEME.siteName}`, 'Affiliate transparency disclosure', '/disclosure.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto space-y-3"><h1 class="text-2xl font-bold">Affiliate Disclosure</h1><p class="text-slate-600 text-sm leading-relaxed">${esc(THEME.siteName)} participates in affiliate marketing programs (including Digistore24). When you click a link to an official manufacturer page and complete a purchase, we may earn a commission at no additional cost to you. We never invent prices, ratings, or clinical claims.</p></section>`));
fs.writeFileSync(path.join(outDir, 'privacy.html'), layout(`Privacy Policy | ${THEME.siteName}`, 'Privacy Policy', '/privacy.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Privacy Policy</h1><p class="text-slate-600 text-sm">We respect visitor privacy and do not collect personal health data. External vendor sites operate under their own privacy policies.</p></section>`));
fs.writeFileSync(path.join(outDir, 'terms.html'), layout(`Terms of Use | ${THEME.siteName}`, 'Terms of Use', '/terms.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Terms of Use</h1><p class="text-slate-600 text-sm">All content is informational only and does not constitute medical advice. Always consult a qualified healthcare professional before using dietary supplements.</p></section>`));

const urls = ['/', ...PRODUCTS.map((p) => `/${p.slug}`), ...COMPARISONS.map((c) => `/${c.slug}`), ...extraArticles.map((a) => `/${a.slug}`), '/disclosure', '/privacy', '/terms'];
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${THEME.siteUrl}${u}</loc><lastmod>${UPDATED_AT}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${THEME.siteUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#39FF14"/><stop offset="100%" stop-color="#00F5FF"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#09090B"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="url(#g)" stroke-width="4"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="url(#g)">VB</text></svg>\n');
fs.writeFileSync(path.join(outDir, `${THEME.indexNowKey}.txt`), `${THEME.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${THEME.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(THEME.siteName)}</title><link>${THEME.siteUrl}/</link><description>${esc(THEME.tagline)}</description><language>en-us</language>${extraArticles.slice(0, 10).map((a) => `<item><title>${esc(a.title)}</title><link>${THEME.siteUrl}/${esc(a.slug)}</link><description>${esc(a.description)}</description></item>`).join('')}</channel></rss>\n`);
console.log(`VitalBio Review v2 (Versus Spec Hub) generated successfully (${urls.length} URLs, ${COMPARISONS.length} A vs B pages)!`);
